import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from remote_prune_policy import select_remote_orphans


class RemoteArabicPrunePolicyTests(unittest.TestCase):
    def test_removes_old_arabic_pages_even_when_previous_manifest_knows_them(self):
        previous = {
            "ar/index.html",
            "ar/vip.html",
            "ar/methodologie.html",
            "ar/code-promo-1xbet.html",
            "ar/bonus-888starz-btts221/old-guide.html",
        }
        current = {
            "ar/code-promo-melbet.html",
            "ar/bonus-888starz-btts221/index.html",
        }
        remote = previous | current | {"ar/untracked-old-page.html"}

        result = select_remote_orphans("ar/", remote, previous, current)

        self.assertEqual(
            result,
            [
                "ar/bonus-888starz-btts221/old-guide.html",
                "ar/index.html",
                "ar/methodologie.html",
                "ar/untracked-old-page.html",
                "ar/vip.html",
            ],
        )
        self.assertNotIn("ar/code-promo-1xbet.html", result)
        self.assertNotIn("ar/code-promo-melbet.html", result)
        self.assertNotIn("ar/bonus-888starz-btts221/index.html", result)

    def test_keeps_conservative_manifest_policy_for_other_trees(self):
        previous = {"en/old-page.html", "match/old-match.html"}
        current = {"en/current-page.html"}
        remote = previous | current | {"en/untracked.html", "match/untracked.html"}

        self.assertEqual(
            select_remote_orphans("en/", remote, previous, current),
            ["en/untracked.html"],
        )
        self.assertEqual(
            select_remote_orphans("match/", remote, previous, current),
            ["match/untracked.html"],
        )

    def test_only_exact_promo_route_files_are_protected(self):
        current = set()
        remote = {
            "ar/code-promo-1xbet.html",
            "ar/code-promo-1xbet/index.html",
            "ar/code-promo-1xbet/old-page.html",
            "ar/bonus-888starz-btts221/extra/index.html",
        }

        result = select_remote_orphans("ar/", remote, set(), current)

        self.assertEqual(
            result,
            [
                "ar/bonus-888starz-btts221/extra/index.html",
                "ar/code-promo-1xbet/old-page.html",
            ],
        )


if __name__ == "__main__":
    unittest.main()
