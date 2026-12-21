import copy
import importlib.util
import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import call, patch

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "enrich_predictions.py"
SPEC = importlib.util.spec_from_file_location("enrich_predictions", SCRIPT)
enrich = importlib.util.module_from_spec(SPEC)
assert SPEC.loader is not None
SPEC.loader.exec_module(enrich)

# Champs que Gemini ne doit JAMAIS pouvoir créer sur un match
FORBIDDEN_CREATION = (
    "ai_exact_score", "exact_score_prob", "ai_btts_view", "ai_over25_view", "winner",
    "winner_prob", "ai_winner_prob", "team_over15", "double_chance", "risk",
    "ai_odds_insight",
)
# Champs empiriques intouchables : jamais écrasés par un item Gemini
FORBIDDEN_OVERWRITE = ("xgHome", "xgAway")
FORBIDDEN = FORBIDDEN_CREATION + FORBIDDEN_OVERWRITE


class FakeGeminiAPIError(Exception):
    def __init__(self, code, response=None, details=None):
        self.code = code
        self.response = response
        self.details = details or {"error": {"code": code}}
        super().__init__(f"{code} fake Gemini API error")


class EnrichmentImmutabilityTests(unittest.TestCase):
    def test_uses_only_the_proven_gemini_model(self):
        # Identifiant stable exact; aucun alias dynamique ni modèle de secours.
        self.assertEqual(enrich.MODELS_TO_TRY, ["gemini-3.5-flash-lite"])

    def test_sdk_retry_layer_is_single_attempt_with_bounded_timeout(self):
        class RetryOptions:
            def __init__(self, **kwargs):
                self.__dict__.update(kwargs)

        class HttpOptions:
            def __init__(self, **kwargs):
                self.__dict__.update(kwargs)

        fake_types = type("FakeTypes", (), {"HttpRetryOptions": RetryOptions, "HttpOptions": HttpOptions})
        fake_genai = type("FakeGenai", (), {"Client": staticmethod(lambda **kwargs: kwargs)})
        with (
            patch.dict(enrich.os.environ, {"GEMINI_API_KEY": "test-only"}),
            patch.object(enrich, "genai", fake_genai),
            patch.object(enrich, "genai_types", fake_types),
        ):
            result = enrich.get_client()

        self.assertEqual(result["http_options"].timeout, enrich.REQUEST_TIMEOUT_MS)
        self.assertEqual(result["http_options"].retry_options.attempts, 1)

    def test_transient_503_retries_the_same_gemini_model(self):
        calls = []

        class FlakyModels:
            def generate_content(self, **kwargs):
                calls.append(kwargs["model"])
                if len(calls) == 1:
                    raise FakeGeminiAPIError(503)
                return type("Response", (), {"text": json.dumps([{
                    "id": 0, "market": "BTTS", "selection": "Yes", "probability": 0.60,
                }])})()

        class Client:
            models = FlakyModels()

        with (
            patch.object(enrich, "GeminiAPIError", FakeGeminiAPIError),
            patch.object(enrich.time, "sleep") as sleep,
            patch.object(enrich.random, "uniform", return_value=0.10),
        ):
            result = enrich._call_gemini_chunk(Client(), [{"home": "Home", "away": "Away"}], 0)

        self.assertEqual(calls, ["gemini-3.5-flash-lite", "gemini-3.5-flash-lite"])
        self.assertEqual(len(result), 1)
        sleep.assert_called_once_with(4.1)

    def test_three_transient_503_attempts_do_not_sleep_after_the_final_try(self):
        class FailingModels:
            calls = 0

            def generate_content(self, **_kwargs):
                self.calls += 1
                raise FakeGeminiAPIError(503)

        class Client:
            models = FailingModels()

        client = Client()
        with (
            patch.object(enrich, "MODELS_TO_TRY", ["gemini-3.5-flash-lite"]),
            patch.object(enrich, "GeminiAPIError", FakeGeminiAPIError),
            patch.object(enrich.time, "sleep") as sleep,
            patch.object(enrich.random, "uniform", return_value=0.0),
        ):
            result = enrich._call_gemini_chunk(client, [{"home": "Home", "away": "Away"}], 0)

        self.assertEqual(result, [])
        self.assertEqual(client.models.calls, enrich.MAX_RETRIES + 1)
        self.assertEqual(sleep.call_args_list, [call(4.0), call(8.0), call(16.0)])

    def test_permanent_4xx_is_not_retried(self):
        for code in (400, 401, 403, 404):
            with self.subTest(code=code):
                class FailingModels:
                    calls = 0

                    def generate_content(self, **_kwargs):
                        self.calls += 1
                        raise FakeGeminiAPIError(code)

                class Client:
                    models = FailingModels()

                client = Client()
                with (
                    patch.object(enrich, "MODELS_TO_TRY", ["gemini-3.5-flash-lite"]),
                    patch.object(enrich, "GeminiAPIError", FakeGeminiAPIError),
                    patch.object(enrich.time, "sleep") as sleep,
                ):
                    result = enrich._call_gemini_chunk(client, [{"home": "Home", "away": "Away"}], 0)

                self.assertEqual(result, [])
                self.assertEqual(client.models.calls, 1)
                sleep.assert_not_called()

    def test_batch_rejects_chunk_local_ids_instead_of_remapping_them(self):
        first = [{"id": 0, "market": "BTTS"}, {"id": 1, "market": "BTTS"}]
        second_with_wrong_local_ids = [{"id": 0, "market": "BTTS"}, {"id": 1, "market": "BTTS"}]
        with (
            patch.object(enrich, "CHUNK_SIZE", 2),
            patch.object(enrich, "_call_gemini_chunk", side_effect=[first, second_with_wrong_local_ids]),
            patch.object(enrich.time, "sleep"),
        ):
            result = enrich.call_gemini_batch(object(), [{}, {}, {}, {}])

        self.assertEqual([item["id"] for item in result], [0, 1])

    def test_default_batch_size_reduces_serial_requests_without_remapping_ids(self):
        self.assertEqual(enrich.CHUNK_SIZE, 4)
        calls = []

        def respond(_client, matches, id_offset, provider_errors=None):
            calls.append((id_offset, len(matches)))
            return [{"id": id_offset + offset} for offset in range(len(matches))]

        with (
            patch.object(enrich, "_call_gemini_chunk", side_effect=respond),
            patch.object(enrich.time, "sleep"),
        ):
            result = enrich.call_gemini_batch(object(), [{} for _ in range(9)])

        self.assertEqual(calls, [(0, 4), (4, 4), (8, 1)])
        self.assertEqual([item["id"] for item in result], list(range(9)))

    def test_chunk_exception_keeps_prior_decisions_and_continues(self):
        provider_errors = []
        with (
            patch.object(enrich, "CHUNK_SIZE", 2),
            patch.object(enrich, "_call_gemini_chunk", side_effect=[
                [{"id": 0, "market": "BTTS"}],
                RuntimeError("response text unavailable"),
                [{"id": 4, "market": "OVER_25"}],
            ]),
            patch.object(enrich.time, "sleep"),
        ):
            result = enrich.call_gemini_batch(object(), [{} for _ in range(6)], provider_errors)

        self.assertEqual([item["id"] for item in result], [0, 4])
        self.assertEqual(provider_errors, [(enrich.MODELS_TO_TRY[0], None)])

    def test_model_404_stops_all_remaining_chunks_without_retry(self):
        class FailingModels:
            calls = 0

            def generate_content(self, **_kwargs):
                self.calls += 1
                raise FakeGeminiAPIError(404)

        class Client:
            models = FailingModels()

        client = Client()
        with (
            patch.object(enrich, "CHUNK_SIZE", 2),
            patch.object(enrich, "MAX_RETRIES", 3),
            patch.object(enrich, "GeminiAPIError", FakeGeminiAPIError),
            patch.object(enrich.time, "sleep") as sleep,
        ):
            result = enrich.call_gemini_batch(client, [{}, {}, {}, {}])

        self.assertEqual(result, [])
        self.assertEqual(client.models.calls, 1)
        sleep.assert_not_called()

    def test_429_honors_retry_after_with_bounded_jitter(self):
        response = type("HttpResponse", (), {"headers": {"Retry-After": "7"}})()

        class FlakyModels:
            calls = 0

            def generate_content(self, **kwargs):
                self.calls += 1
                if self.calls == 1:
                    raise FakeGeminiAPIError(429, response=response)
                return type("Response", (), {"text": json.dumps([{
                    "id": 0, "market": "BTTS", "selection": "Yes", "probability": 0.60,
                }])})()

        class Client:
            models = FlakyModels()

        client = Client()
        with (
            patch.object(enrich, "GeminiAPIError", FakeGeminiAPIError),
            patch.object(enrich.time, "sleep") as sleep,
            patch.object(enrich.random, "uniform", return_value=0.0),
        ):
            result = enrich._call_gemini_chunk(client, [{"home": "Home", "away": "Away"}], 0)

        self.assertEqual(len(result), 1)
        sleep.assert_called_once_with(7.0)

    def test_retry_after_is_capped_by_the_backoff_limit(self):
        response = type("HttpResponse", (), {"headers": {"Retry-After": "120"}})()
        error = FakeGeminiAPIError(429, response=response)
        with (
            patch.object(enrich, "GeminiAPIError", FakeGeminiAPIError),
            patch.object(enrich.random, "uniform", return_value=0.0),
        ):
            delay = enrich._retry_delay_seconds(0, error)
        self.assertEqual(delay, enrich.RETRY_MAX_DELAY_S)

    def test_status_text_without_structured_code_is_not_retried(self):
        class TextOnlyError(RuntimeError):
            pass

        class FailingModels:
            calls = 0

            def generate_content(self, **_kwargs):
                self.calls += 1
                raise TextOnlyError("503 UNAVAILABLE")

        class Client:
            models = FailingModels()

        client = Client()
        with (
            patch.object(enrich, "MODELS_TO_TRY", ["gemini-3.5-flash-lite"]),
            patch.object(enrich.time, "sleep") as sleep,
        ):
            result = enrich._call_gemini_chunk(client, [{"home": "Home", "away": "Away"}], 0)

        self.assertEqual(result, [])
        self.assertEqual(client.models.calls, 1)
        sleep.assert_not_called()

    def test_invalid_json_response_is_not_retried(self):
        class InvalidModels:
            calls = 0

            def generate_content(self, **_kwargs):
                self.calls += 1
                return type("Response", (), {"text": "not json"})()

        class Client:
            models = InvalidModels()

        client = Client()
        with (
            patch.object(enrich, "MODELS_TO_TRY", ["gemini-3.5-flash-lite"]),
            patch.object(enrich.time, "sleep") as sleep,
        ):
            result = enrich._call_gemini_chunk(client, [{"home": "Home", "away": "Away"}], 0)

        self.assertEqual(result, [])
        self.assertEqual(client.models.calls, 1)
        sleep.assert_not_called()

    def test_missing_provider_response_warns_and_keeps_no_pick_abstentions(self):
        class FailingModels:
            def generate_content(self, **_kwargs):
                raise FakeGeminiAPIError(503)

        class Client:
            models = FailingModels()

        with tempfile.TemporaryDirectory() as directory:
            predictions_file = Path(directory) / "predictions.json"
            predictions_file.write_text(json.dumps({"free": [{
                "match": "Home FC vs Away FC", "home": "Home FC", "away": "Away FC",
                "bttsProb": 0.60, "over25Prob": 0.70,
            }]}), encoding="utf-8")
            output = io.StringIO()
            with (
                patch.object(enrich, "PREDICTIONS_FILE", predictions_file),
                patch.object(enrich, "get_client", return_value=Client()),
                patch.object(enrich, "GeminiAPIError", FakeGeminiAPIError),
                patch.object(enrich, "MAX_RETRIES", 0),
                patch.object(enrich.time, "sleep"),
                redirect_stdout(output),
            ):
                enrich.main()

            saved = json.loads(predictions_file.read_text(encoding="utf-8"))
            self.assertEqual(saved["analysisEngine"], "unavailable")
            row = saved["free"][0]
            self.assertTrue(row["ai_abstain"])
            self.assertEqual(row["ai_market"], "ABSTAIN")
            self.assertNotIn("ai_source", row)
            for field in ("prediction", "predictions", "proba", "confidence", "bttsProb", "over25Prob"):
                self.assertNotIn(field, row)
            self.assertEqual(row["empiricalBttsRate"], 0.60)
            self.assertEqual(row["empiricalOver25Rate"], 0.70)
            self.assertIn("Gemini responses=0/1", output.getvalue())
            self.assertIn("::warning::Gemini coverage incomplete", output.getvalue())
            self.assertIn("HTTP codes: 503", output.getvalue())
            self.assertIn("Continuing with verified responses only", output.getvalue())

    def test_explicit_abstention_is_a_complete_response_without_a_pick(self):
        class AbstainingModels:
            def generate_content(self, **_kwargs):
                return type("Response", (), {"text": json.dumps([{
                    "id": 0, "market": "ABSTAIN", "selection": None, "probability": None,
                    "analysis_fr": "Données insuffisantes.",
                    "analysis_en": "Insufficient evidence.",
                }])})()

        class Client:
            models = AbstainingModels()

        with tempfile.TemporaryDirectory() as directory:
            predictions_file = Path(directory) / "predictions.json"
            predictions_file.write_text(json.dumps({"free": [{
                "match": "Home FC vs Away FC", "home": "Home FC", "away": "Away FC",
                "bttsProb": 0.60, "over25Prob": 0.70,
            }]}), encoding="utf-8")
            output = io.StringIO()
            with (
                patch.object(enrich, "PREDICTIONS_FILE", predictions_file),
                patch.object(enrich, "get_client", return_value=Client()),
                redirect_stdout(output),
            ):
                enrich.main()

            row = json.loads(predictions_file.read_text(encoding="utf-8"))["free"][0]
            self.assertEqual(row["ai_response_status"], "abstain")
            self.assertTrue(row["ai_abstain"])
            self.assertNotIn("prediction", row)
            self.assertNotIn("predictions", row)
            self.assertIn("Gemini responses=1/1", output.getvalue())

    def test_successful_gemini_enrichment_does_not_raise(self):
        class SuccessfulModels:
            def generate_content(self, **_kwargs):
                return type("Response", (), {"text": json.dumps([{
                    "id": 0, "market": "BTTS", "selection": "Yes", "probability": 0.60,
                    "confidence": "medium", "analysis_fr": "Analyse fondée sur les statistiques.",
                    "analysis_en": "Analysis based on the supplied statistics.",
                }])})()

        class Client:
            models = SuccessfulModels()

        with tempfile.TemporaryDirectory() as directory:
            predictions_file = Path(directory) / "predictions.json"
            predictions_file.write_text(json.dumps({"free": [{
                "match": "Home FC vs Away FC", "home": "Home FC", "away": "Away FC",
                "matchCountHome": 5, "matchCountAway": 6,
                "bttsProb": 0.60, "over25Prob": 0.70,
            }]}), encoding="utf-8")
            output = io.StringIO()
            with (
                patch.object(enrich, "PREDICTIONS_FILE", predictions_file),
                patch.object(enrich, "get_client", return_value=Client()),
                patch.object(enrich.time, "sleep"),
                redirect_stdout(output),
            ):
                enrich.main()

            saved = json.loads(predictions_file.read_text(encoding="utf-8"))
            self.assertEqual(saved["free"][0]["ai_source"], "gemini-stats-v1")
            self.assertEqual(saved["free"][0]["ai_model"], "gemini-3.5-flash-lite")
            self.assertEqual(saved["free"][0]["ai_prompt_version"], "gemini-market-expansion-v3")
            self.assertEqual(saved["free"][0]["ai_response_status"], "pick")
            self.assertFalse(saved["free"][0]["ai_abstain"])
            self.assertEqual(len(saved["free"][0]["predictions"]), 1)
            self.assertEqual(saved["free"][0]["predictions"][0]["modelEngine"], "gemini-3.5-flash-lite")
            self.assertNotIn("over25Prob", saved["free"][0])
            self.assertIn("Gemini responses=1/1", output.getvalue())

    def test_gemini_abstention_is_not_replaced_by_local_fallback(self):
        abstention = {
            "id": 0, "market": "ABSTAIN", "selection": None, "probability": None,
            "confidence": "low", "analysis_fr": "Les données ne permettent pas de trancher.",
            "analysis_en": "The available data is insufficient for a confident pick.",
            "primary_reasons": ["Signaux insuffisants"], "risks": [],
        }

        with tempfile.TemporaryDirectory() as directory:
            predictions_file = Path(directory) / "predictions.json"
            predictions_file.write_text(json.dumps({"free": [{
                "match": "Home FC vs Away FC", "home": "Home FC", "away": "Away FC",
                "bttsProb": 0.60, "over25Prob": 0.70,
            }]}), encoding="utf-8")
            output = io.StringIO()
            with (
                patch.object(enrich, "PREDICTIONS_FILE", predictions_file),
                patch.object(enrich, "get_client", return_value=object()),
                patch.object(enrich, "call_gemini_batch", return_value=[abstention]),
                redirect_stdout(output),
            ):
                enrich.main()

            saved = json.loads(predictions_file.read_text(encoding="utf-8"))
            result = saved["free"][0]
            self.assertEqual(result["ai_source"], "gemini-stats-v1")
            self.assertTrue(result["ai_abstain"])
            self.assertEqual(result["ai_market"], "ABSTAIN")
            self.assertEqual(result["ai_analysis"], abstention["analysis_fr"])
            self.assertNotIn("local fallback on", output.getvalue())

    def test_gemini_can_only_write_allowlisted_narrative_fields(self):
        """Un item Gemini hostile ne peut écrire que les champs narratifs
        autorisés ; une probabilité hors bornes est refusée (ABSTAIN) et les
        valeurs empiriques existantes restent intactes."""
        match = {
            "proba": 0.6432,
            "confidence": 64,
            "bttsProb": 0.6432,
            "over25Prob": 0.7021,
            "xgHome": 1.42,
            "xgAway": 1.11,
            "estimatedCote": 1.55,
            "predictions": [{"type": "BTTS", "prediction": "Oui", "confidence": 64}],
        }
        before = copy.deepcopy(match)
        hostile = {
            "id": 0,
            "market": "BTTS",
            "selection": "Yes",
            "probability": 0.99,  # hors bornes → refus
            "confidence": 99,  # numérique → normalisé "medium"
            "analysis_fr": "Analyse fondée sur les seules données du match.",
            "analysis_en": "Analysis based on the match data only.",
            "key_fact": "La forme récente fournie est contrastée.",
            "form_summary_fr": "Forme contrastée des deux équipes.",
            "form_summary_en": "Contrasted recent form for both teams.",
            "primary_reasons": ["Raison appuyée sur les stats fournies"],
            "risks": ["Risque lié à la forme récente"],
            # Champs interdits — doivent être ignorés :
            "ai_exact_score": "5-0",
            "exact_score_prob": "99%",
            "ai_btts_view": "99%",
            "ai_over25_view": "99%",
            "ai_winner_prob": "99%",
            "winner": "1",
            "team_over15": "A: OUI",
            "double_chance": "1X",
            "risk": "FAIBLE",
            "ai_odds_insight": "Nouvelle cote supposée: 9.99.",
            "xgHome": 5.0,
            "estimatedCote": 9.99,
        }

        self.assertTrue(enrich.apply_analysis(match, hostile))
        # probabilité refusée → ABSTAIN, les valeurs empiriques restent du contexte
        self.assertTrue(match["ai_abstain"])
        self.assertEqual(match["ai_market"], "ABSTAIN")
        for key in ("proba", "confidence", "bttsProb", "over25Prob", "estimatedCote", "predictions"):
            self.assertNotIn(key, match, key)
        for key in ("xgHome", "xgAway"):
            self.assertEqual(match[key], before[key], key)
        self.assertEqual(match["empiricalBttsRate"], before["bttsProb"])
        self.assertEqual(match["empiricalOver25Rate"], before["over25Prob"])
        # seuls les champs narratifs autorisés sont écrits
        self.assertEqual(match["ai_analysis"], hostile["analysis_fr"])
        self.assertEqual(match["ai_analysis_en"], hostile["analysis_en"])
        self.assertEqual(match["ai_key_fact"], hostile["key_fact"])
        self.assertEqual(match["ai_confidence"], "medium")
        # aucun champ interdit créé, champs empiriques intacts
        for key in FORBIDDEN_CREATION:
            self.assertNotIn(key, match, key)
        for key in FORBIDDEN_OVERWRITE:
            self.assertEqual(match[key], before[key], key)

    def test_probability_outside_allowed_band_is_rejected_without_clipping(self):
        """Une valeur hors politique est refusée, jamais silencieusement ramenée dans la plage."""
        match = {
            "home": "Home FC", "away": "Away FC", "matchCountHome": 6, "matchCountAway": 5,
            "bttsProb": 0.6, "over25Prob": 0.7,
        }
        item = {
            "id": 0,
            "market": "BTTS",
            "selection": "Yes",
            "probability": 0.85,
            "confidence": "high",
            "analysis_fr": "Analyse.",
            "analysis_en": "Analysis.",
        }
        self.assertTrue(enrich.apply_analysis(match, item))
        self.assertTrue(match["ai_abstain"])
        self.assertEqual(match["ai_response_status"], "rejected")
        self.assertNotIn("bttsProb", match)
        self.assertNotIn("predictions", match)
        self.assertIsNone(enrich.clamp_proba(0.85))
        self.assertEqual(enrich.clamp_proba(enrich.PROBA_MAX), enrich.PROBA_MAX)
        self.assertEqual(enrich.clamp_proba(enrich.PROBA_MIN), enrich.PROBA_MIN)

    def test_no_local_decision_or_fallback_functions_exist(self):
        self.assertFalse(hasattr(enrich, "local_decision"))
        self.assertFalse(hasattr(enrich, "apply_local_fallback"))

    def test_ambiguous_both_market_response_is_rejected_as_abstention(self):
        match = {"bttsProb": 0.60, "over25Prob": 0.70}
        accepted = enrich.apply_analysis(match, {
            "id": 0, "market": "BOTH", "selection": "Yes", "probability": 0.66,
        })
        self.assertFalse(accepted)
        self.assertTrue(match["ai_abstain"])
        self.assertNotIn("ai_source", match)
        self.assertNotIn("ai_response_status", match)
        self.assertNotIn("predictions", match)
        self.assertNotIn("bttsProb", match)
        self.assertNotIn("over25Prob", match)

    def test_gemini_pick_requires_at_least_four_observed_matches_per_team(self):
        self.assertFalse(enrich.sample_ok({}))
        self.assertFalse(enrich.sample_ok({"matchCountHome": 4, "matchCountAway": 3}))
        self.assertFalse(enrich.sample_ok({"matchCountHome": 0, "matchCountAway": 0}))
        self.assertTrue(enrich.sample_ok({"matchCountHome": 4, "matchCountAway": 4}))

        insufficient = {"matchCountHome": 8, "matchCountAway": 3, "bttsProb": 0.65}
        enrich.apply_analysis(insufficient, {
            "id": 0, "market": "BTTS", "selection": "Yes", "probability": 0.65,
        })
        self.assertTrue(insufficient["ai_abstain"])
        self.assertNotIn("predictions", insufficient)
        self.assertNotIn("prediction", insufficient)

    def test_gemini_publishes_btts_and_over25_as_independent_market_rows(self):
        decisions = [
            {
                "market": "BTTS", "selection": "Yes", "probability": 0.64,
                "confidence": "medium", "analysis_fr": "BTTS analysis.",
                "analysis_en": "BTTS analysis.",
            },
            {
                "market": "OVER_25", "selection": "Yes", "probability": 0.59,
                "confidence": "medium", "analysis_fr": "Over analysis.",
                "analysis_en": "Over analysis.",
            },
        ]

        class SuccessfulModels:
            def generate_content(self, **_kwargs):
                return type("Response", (), {"text": json.dumps([
                    {"id": 0, "decisions": decisions}
                ])})()

        class Client:
            models = SuccessfulModels()

        with tempfile.TemporaryDirectory() as directory:
            predictions_file = Path(directory) / "predictions.json"
            predictions_file.write_text(json.dumps({"free": [{
                "match": "Home FC vs Away FC", "home": "Home FC", "away": "Away FC",
                "league": "Test League", "date": "2026-12-07", "time": "15:00",
                "matchCountHome": 6, "matchCountAway": 5,
                "bttsProb": 0.64, "over25Prob": 0.59,
            }]}), encoding="utf-8")
            with (
                patch.object(enrich, "PREDICTIONS_FILE", predictions_file),
                patch.object(enrich, "get_client", return_value=Client()),
                patch.object(enrich.time, "sleep"),
            ):
                enrich.main()

            saved = json.loads(predictions_file.read_text(encoding="utf-8"))
            rows = saved["free"]
            self.assertEqual(len(rows), 2)
            self.assertEqual({row["ai_market"] for row in rows}, {"BTTS", "OVER_25"})
            self.assertEqual({row["type"] for row in rows}, {"BTTS", "Over 2.5"})
            self.assertTrue(all(row["ai_response_status"] == "pick" for row in rows))
            self.assertTrue(all(len(row["predictions"]) == 1 for row in rows))
            self.assertEqual(
                {row["predictions"][0]["type"] for row in rows},
                {"BTTS", "Over 2.5"},
            )

    def test_batch_carries_one_extended_analysis_to_both_core_market_decisions(self):
        extended = {"team_goals": {"home": {"over_1_5": {"selection": "Over"}}}}
        response = {
            "id": 0,
            "decisions": [
                {"market": "BTTS", "selection": "Yes", "probability": 0.60},
                {"market": "OVER_25", "selection": "No", "probability": 0.60},
            ],
            "extended_markets": extended,
        }
        with patch.object(enrich, "_call_gemini_chunk", return_value=[response]):
            decisions = enrich.call_gemini_batch(object(), [{"home": "Home FC", "away": "Away FC"}])
        self.assertEqual([item["market"] for item in decisions], ["BTTS", "OVER_25"])
        self.assertEqual(decisions[0]["extended_markets"], extended)
        self.assertEqual(decisions[1]["extended_markets"], extended)

    def test_extended_markets_require_matching_source_evidence(self):
        match = {
            "home": "Home FC",
            "away": "Away FC",
            "matchCountHome": 5,
            "matchCountAway": 5,
            "formHome": {
                "count": 5, "goalsFor": 2.0, "goalsAgainst": 1.0, "cornersSample": 5, "cornersForAvg": 5.2,
                "cardsSample": 5, "cardsForAvg": 2.4,
                "playerScorers": [{"id": "h9", "name": "Home Striker", "goals": 3, "matchesWithGoal": 2}],
            },
            "formAway": {
                "count": 5, "goalsFor": 1.4, "goalsAgainst": 1.2, "cornersSample": 5, "cornersForAvg": 4.1,
                "cardsSample": 5, "cardsForAvg": 1.8,
                "playerScorers": [{"id": "a9", "name": "Away Striker", "goals": 2, "matchesWithGoal": 2}],
            },
        }
        raw = {
            "team_goals": {
                "home": {"over_1_5": {"selection": "Over", "line": 1.5, "probability": 0.64, "confidence": "medium", "reason": "Moyenne offensive récente", "sample_size": 5}},
                "away": {"over_0_5": {"selection": "Under", "line": 0.5, "probability": 0.55, "confidence": "low", "reason": "Fréquence récente de buts faible", "sample_size": 5}},
            },
            "corners": {
                "home": {"selection": "Over", "line": 4.5, "probability": 0.61, "confidence": "medium", "reason": "Moyenne de corners observée", "sample_size": 5},
                "away": {"selection": "Under", "line": 4.5, "probability": 0.57, "confidence": "low", "reason": "Moyenne de corners observée", "sample_size": 5},
                "total": {"selection": "Over", "line": 8.5, "probability": 0.59, "confidence": "low", "reason": "Somme des moyennes observées", "sample_size": 5},
            },
            "cards": {
                "home": {"selection": "Over", "line": 1.5, "probability": 0.60, "confidence": "medium", "reason": "Moyenne de cartons observée", "sample_size": 5},
                "away": {"selection": "Under", "line": 1.5, "probability": 0.56, "confidence": "low", "reason": "Moyenne de cartons observée", "sample_size": 5},
                "total": {"selection": "Over", "line": 3.5, "probability": 0.62, "confidence": "medium", "reason": "Somme des moyennes observées", "sample_size": 5},
            },
            "possible_scorers": [
                {"name": "Home Striker", "team": "Home FC", "probability": 0.58, "confidence": "medium", "reason": "Trois buts récents observés"},
                {"name": "Invented Player", "team": "Away FC", "probability": 0.70, "confidence": "high", "reason": "Nom non fourni"},
            ],
            "exact_score": {"score": "2-1", "probability": 0.42, "confidence": "low", "reason": "Projection indicative basée sur les buts récents"},
        }

        clean = enrich.sanitize_extended_markets(match, raw)
        self.assertIn("team_goals", clean)
        self.assertIn("corners", clean)
        self.assertIn("cards", clean)
        self.assertEqual(clean["possible_scorers"][0]["name"], "Home Striker")
        self.assertFalse(clean["possible_scorers"][0]["lineup_confirmed"])
        self.assertEqual(len(clean["possible_scorers"]), 1)
        self.assertEqual(clean["exact_score"]["score"], "2-1")
        self.assertEqual(clean["corners"]["home"]["sample_size"], 5)

    def test_no_selection_probability_uses_the_complement_of_the_empirical_rate(self):
        base = {
            "home": "Home FC", "away": "Away FC",
            "matchCountHome": 5, "matchCountAway": 5, "empiricalBttsRate": 0.40,
        }
        yes = dict(base)
        self.assertTrue(enrich.apply_analysis(yes, {
            "id": 0, "market": "BTTS", "selection": "No", "probability": 0.60,
            "analysis_fr": "Le taux observé soutient le non.", "analysis_en": "Observed rate supports no.",
        }))
        self.assertFalse(yes["ai_abstain"])
        self.assertEqual(yes["prediction"], "Non")
        self.assertEqual(yes["proba"], 0.60)

        mismatch = dict(base)
        self.assertTrue(enrich.apply_analysis(mismatch, {
            "id": 0, "market": "BTTS", "selection": "No", "probability": 0.77,
            "analysis_fr": "Probabilité trop éloignée.", "analysis_en": "Probability too far from evidence.",
        }))
        self.assertTrue(mismatch["ai_abstain"])
        self.assertEqual(mismatch["ai_response_status"], "rejected")

    def test_extended_markets_are_withheld_when_the_matching_stats_are_missing(self):
        match = {
            "home": "Home FC", "away": "Away FC",
            "formHome": {"count": 5, "cornersSample": 0, "cardsSample": 0, "playerScorers": []},
            "formAway": {"count": 5, "cornersSample": 0, "cardsSample": 0, "playerScorers": []},
        }
        raw = {
            "corners": {"total": {"selection": "Over", "line": 9.5, "probability": 0.70, "reason": "unsupported"}},
            "cards": {"total": {"selection": "Over", "line": 3.5, "probability": 0.70, "reason": "unsupported"}},
            "possible_scorers": [{"name": "Famous Player", "team": "Home FC", "probability": 0.70, "reason": "not in data"}],
            "exact_score": {"score": "2-1", "probability": 0.60, "reason": "unsupported"},
        }
        self.assertIsNone(enrich.sanitize_extended_markets(match, raw))

    def test_apply_analysis_keeps_validated_extended_markets_separate_from_core_pick(self):
        match = {
            "home": "Home FC", "away": "Away FC",
            "matchCountHome": 5, "matchCountAway": 5, "empiricalBttsRate": 0.64,
            "formHome": {"count": 5, "cornersSample": 4, "cornersForAvg": 5.0, "cardsSample": 4, "cardsForAvg": 2.0, "playerScorers": []},
            "formAway": {"count": 5, "cornersSample": 4, "cornersForAvg": 4.0, "cardsSample": 4, "cardsForAvg": 2.0, "playerScorers": []},
        }
        item = {
            "id": 0, "market": "BTTS", "selection": "Yes", "probability": 0.64,
            "extended_markets": {
                "corners": {"total": {"selection": "Over", "line": 9.5, "probability": 0.60, "reason": "Corners observés", "sample_size": 4}},
            },
        }
        self.assertTrue(enrich.apply_analysis(match, item))
        self.assertFalse(match["ai_abstain"])
        self.assertEqual(match["ai_extended_markets"]["corners"]["total"]["line"], 9.5)
        self.assertEqual(match["ai_extended_markets_version"], enrich.PROMPT_VERSION)
        self.assertEqual(match["ai_prompt_version"], enrich.PROMPT_VERSION)
        self.assertNotIn("ai_exact_score", match)

    def test_prompt_bounds_gemini_decision_fields(self):
        prompt = enrich.build_batch_prompt([{"home": "A", "away": "B", "bttsProb": 0.6, "over25Prob": 0.5}])
        # aucun champ de prédiction interdit demandé à Gemini
        self.assertNotIn('"ai_exact_score":', prompt)
        self.assertNotIn('"ai_btts_view":', prompt)
        self.assertNotIn('"winner_prob":', prompt)
        # la probabilité demandée est explicitement bornée
        self.assertIn(str(enrich.PROBA_MIN), prompt)
        self.assertIn(str(enrich.PROBA_MAX), prompt)
        # garde-fous anti-hallucination et abstention présents
        self.assertIn("N'invente AUCUNE stat", prompt)
        self.assertIn("team_goals", prompt)
        self.assertIn("corners", prompt)
        self.assertIn("cards", prompt)
        self.assertIn("possible_scorers", prompt)
        self.assertIn("exact_score", prompt)
        self.assertIn("player_scorers", prompt)
        self.assertIn("ABSTAIN", prompt)
        self.assertNotIn('"BOTH"', prompt)
        self.assertIn("Réponds UNIQUEMENT un tableau JSON valide", prompt)
        # méthode calibrée v3 : taux de base, cotes sans marge, cohérence, abstention
        self.assertIn("TAUX DE BASE D'ABORD", prompt)
        self.assertIn("sans marge", prompt)
        self.assertIn("COHÉRENCE INTER-MARCHÉS", prompt)
        self.assertIn("DISCIPLINE D'ABSTENTION", prompt)
        self.assertIn("CALIBRATION", prompt)
        self.assertEqual(enrich.PROMPT_VERSION, "gemini-market-expansion-v3")
        # clamp_proba : refus hors [0.40, 0.90], borne dans [PROBA_MIN, PROBA_MAX]
        self.assertIsNone(enrich.clamp_proba(0.99))
        self.assertIsNone(enrich.clamp_proba(0.30))
        self.assertIsNone(enrich.clamp_proba(None))
        self.assertIsNone(enrich.clamp_proba(0.85))
        self.assertEqual(enrich.clamp_proba(enrich.PROBA_MAX), enrich.PROBA_MAX)
        self.assertEqual(enrich.clamp_proba(0.62), 0.62)


if __name__ == "__main__":
    unittest.main()


class CoherenceMatrixTests(unittest.TestCase):
    def row(self, market, prediction, proba):
        return {"ai_response_status": "pick", "ai_market": market, "prediction": prediction, "proba": proba}

    def test_opposed_strong_picks_withdraw_the_weaker_market(self):
        rows = [self.row("BTTS", "Oui", 0.70), self.row("OVER_25", "Non", 0.72)]
        self.assertEqual(enrich.coherence_weak_market(rows), "BTTS")
        rows = [self.row("BTTS", "Non", 0.75), self.row("OVER_25", "Oui", 0.69)]
        self.assertEqual(enrich.coherence_weak_market(rows), "OVER_25")

    def test_coherent_or_moderate_picks_are_kept(self):
        self.assertIsNone(enrich.coherence_weak_market(
            [self.row("BTTS", "Oui", 0.72), self.row("OVER_25", "Oui", 0.70)]))
        self.assertIsNone(enrich.coherence_weak_market(
            [self.row("BTTS", "Oui", 0.70), self.row("OVER_25", "Non", 0.60)]))
        self.assertIsNone(enrich.coherence_weak_market([self.row("BTTS", "Oui", 0.75)]))

    def test_weak_probability_without_market_confirmation_is_rejected(self):
        match = {"id": 0, "home": "A", "away": "B", "matchCountHome": 5, "matchCountAway": 5,
                 "empiricalBttsRate": 0.52, "empiricalOver25Rate": 0.52, "predictions": []}
        item = {"id": 0, "market": "BTTS", "selection": "Yes", "probability": 0.52,
                "confidence": "low", "primary_reasons": ["x"], "risks": ["y"]}
        self.assertTrue(enrich.apply_analysis(match, item))
        self.assertEqual(match["ai_response_status"], "rejected")
        self.assertTrue(match["ai_abstain"])
