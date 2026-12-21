/**
 * ════════════════════════════════════════════════════════════════════════════
 * Concept C — PredictionCardCompact
 * Carte de match compacte premium (≈120 px desktop), design "Minimaliste
 * Data Terminal", couleurs 100 % alignées sur le design system du site
 * (src/app/globals.css — bloc :root final lignes 10773–10899 : fond #0a111a,
 * carte #111c26, cyan analytique #63c6d7, VIP lavande #8B8DD6, WIN vert
 * #4CC38A, LIVE ambre #FFB86B, CTA ivoire #f1efe8 sur texte #101820).
 *
 * ARCHITECTURE SERVER / CLIENT (Next.js 16 · React 19) :
 *   Ce fichier est volontairement SANS "use client" et SANS props fonction :
 *   il est "server-safe". Précision exacte (revue d'architecture §70) :
 *   - importé DIRECTEMENT par un Server Component (page RSC), il est rendu
 *     côté serveur ; aucune erreur de sérialisation possible.
 *   - importé via PredictionCardCompactInteractive.tsx ("use client"), la
 *     carte fait partie du graphe CLIENT (rendu + hydratation) — c'est le
 *     comportement voulu pour l'interactivité ; dans ce parcours la carte
 *     n'est PAS un Server Component, elle reste simplement sans état interne.
 *   - Les actions portent un attribut `data-cc3-action` ("match" | "analyse"
 *     | "unlock"). L'interactivité JavaScript est assurée par le wrapper
 *     client, qui délègue les clics vers les handlers du parent.
 *   - Sans URL ni handler ni panneau d'analyse, l'action « Analyse » n'est
 *     pas rendue du tout (aucun bouton mort) ; « Fiche du match » sans URL
 *     rend un bouton aria-disabled explicitement titré « indisponible ».
 *
 *   EXTENSION INTÉGRATION PRODUCTION (BttsTodayDashboard) — tout est
 *   optionnel, la carte de démonstration garde son rendu d'origine :
 *   slots ReactNode (logos réels TeamLogo, teaser VIP, lien marché manquant,
 *   panneau d'analyse natif <details>), marchés étendus (données réelles
 *   aiExtendedMarkets), provenance, jour et compte à rebours.
 *   Le panneau d'analyse utilise <details>/<summary> natifs : aucun JS,
 *   utilisable tel quel dans un Server Component.
 *
 * Variantes couvertes (props) :
 *   status "upcoming" | "live" | "finished"
 *   vipLocked / vipUnlocked      → cover cotes verrouillées / accès VIP
 *   topPick                      → badge flamme + bordure cyan
 *   oddsSources                  → comparateur multi-bookmakers
 *   markets / results / verdict  → marchés à venir ou résultats validés
 *
 * Feuille de style : concept-c.css (préfixe .cc3-, import à faire une fois,
 * ex. dans le composant parent ou le layout — voir README.md).
 * ════════════════════════════════════════════════════════════════════════════ */

import type { ReactNode } from "react";
import { Banknote, BrainCircuit, Check, ClipboardList, Clock3, Copy, Flame, Flag, Gem, Hourglass, LockKeyhole, Star, Trophy, X, Zap, ChartNoAxesCombined } from "lucide-react";
import PremiumIcon from '@/components/bttsbet/PremiumIcon';

export type ConceptCStatus = "upcoming" | "live" | "finished";
export type ConceptCSide = "oui" | "non";

export interface ConceptCFormLetter {
  letter: string;
  kind: "win" | "draw" | "loss";
}

export interface ConceptCLogo {
  /** 2–4 lettres affichées dans la pastille (ex. "ARS") */
  initials: string;
  /** Couleur de départ du dégradé (identité du club) */
  from: string;
  /** Couleur d'arrivée du dégradé */
  to: string;
  /** true → texte sombre sur pastille claire */
  light?: boolean;
}

export interface ConceptCMarketRow {
  id: string;
  primary?: boolean;
  /** ex. "BTTS" ou "Over 2.5" */
  name: string;
  /** Nom complet localisé pour l'aria-label (ex. "BTTS — Les deux équipes marquent") */
  ariaName?: string;
  pick: ConceptCSide;
  /** probabilité du pick, 0–100 */
  prob: number;
  /** probabilité adverse, affichée à droite (ex. "Non 32%") */
  probOther: number;
  /** libellé du côté adverse, ex. "Non" */
  otherLabel?: string;
  /** cote principale réelle du marché, si publiée (jamais inventée) */
  odds?: string;
}

export interface ConceptCOddsTile {
  label: string;
  value: string;
  /** true → tuile mise en avant (cyan) */
  hot?: boolean;
}

export interface ConceptCOddsSource {
  book: string;
  value: string;
  /** true → meilleure cote (surlignée cyan + ⭐) */
  best?: boolean;
}

export interface ConceptCResultRow {
  /** ex. "BTTS"; may be empty when the card only needs a result badge. */
  name: string;
  ok: boolean;
  status?: 'won' | 'lost' | 'verifying';
  /** ex. "Oui · 2 buts marqués" */
  note: string;
}

export interface ConceptCExtraMarketRow {
  id: string;
  /** ex. "Corners · Total du match" */
  label: string;
  /** ex. "Over 9.5" — absent pour un marché verrouillé */
  selection?: string;
  /** probabilité réelle publiée, 0–100 (omise si absente des données) */
  prob?: number;
  /** Marché verrouillé : jamais de sélection ni de probabilité rendues,
   *  même si l'appelant en fournissait par erreur. */
  locked?: boolean;
}

export interface ConceptCVerdict {
  label: string;
  note?: string;
}

export interface ConceptCPrediction {
  id: string;
  league: string;
  /** ex. "Sam 14.12 · 18:30" */
  kickoff: string;
  /** libellé du jour résolu côté parent (ex. "Aujourd'hui", "Demain") */
  dayLabel?: string;
  status: ConceptCStatus;
  /** minute live, ex. "67'" */
  minute?: string;
  home: string;
  away: string;
  homeLogo?: ConceptCLogo;
  awayLogo?: ConceptCLogo;
  homeScore?: number | string;
  awayScore?: number | string;
  /** forme réelle localisée — omise si absente des données */
  homeForm?: ConceptCFormLetter[];
  awayForm?: ConceptCFormLetter[];
  markets: ConceptCMarketRow[];
  /** libellé oddsline, ex. "Cotes · Pinnacle" */
  oddsLabel?: string;
  /** ex. "MAJ 18:02" */
  oddsUpdatedAt?: string;
  odds?: ConceptCOddsTile[];
  /** comparateur multi-sources (variante cotes) */
  oddsSources?: ConceptCOddsSource[];
  oddsSourcesNote?: string;
  /** libellé "Meilleure cote ⭐" au-dessus des tuiles best */
  oddsBestLabel?: string;
  oddsBestTiles?: ConceptCOddsTile[];
  vipLocked?: boolean;
  vipUnlocked?: boolean;
  topPick?: boolean;
  /** ex. ["+1.5 buts", "Corners 9.5"] */
  chips?: string[];
  /** stats analytiques top pick, ex. ["xG 2.1 · 1.4"] */
  stats?: string[];
  /** ex. "Confiance modèle" */
  confidenceLabel?: string;
  /** ex. "84%" */
  confidenceValue?: string;
  results?: ConceptCResultRow[];
  verdict?: ConceptCVerdict;
  matchUrl?: string;
  analysisUrl?: string;
  unlockUrl?: string;
}

export interface ConceptCLabels {
  analyse: string;
  /** bouton analyse d'une carte VIP débloquée */
  analyseVip: string;
  matchSheet: string;
  unlock: string;
  /** titre explicite d'une action sans URL configurée */
  unavailable: string;
  /** placeholder d'une colonne marchés vide */
  noMarkets: string;
  vipLockedOdds: string;
  vipBadge: string;
  vipUnlockedBadge: string;
  topPickBadge: string;
  soon: string;
  live: string;
  done: string;
  yes: string;
  no: string;
  /** aria-label du bandeau de marchés étendus */
  extraMarketsAria: string;
  copy: string;
  copied: string;
  copyFailed?: string;
  odds: string;
  /** Optional source label for the primary market probability. */
  probabilityLabel?: string;
  /** Salutation miniature VISIONA ligne Over 2.5 (ouverture de page). */
  greeting?: string;
}

const stripCardEmoji = (value: string) => value.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").replace(/\s{2,}/g, " ").trim();

const DEFAULT_LABELS: ConceptCLabels = {
  analyse: "Analyse",
  analyseVip: "Analyse VIP détaillée",
  matchSheet: "Fiche du match",
  unlock: "Débloquer",
  unavailable: "Action indisponible — lien non configuré",
  noMarkets: "Marchés en préparation — aucune donnée disponible",
  vipLockedOdds: "Cotes réservées VIP",
  vipBadge: "VIP",
  vipUnlockedBadge: "VIP · Débloqué",
  topPickBadge: "Top pick",
  soon: "À venir",
  live: "LIVE",
  done: "Terminé",
  yes: "Oui",
  greeting: "Bonjour !",
  no: "Non",
  extraMarketsAria: "Marchés complémentaires du match",
  copy: "Copier",
  copied: "Copié",
  copyFailed: "Échec de la copie",
  odds: "Cote",
};

export interface ConceptCAnalysisPanel {
  /** Libellé du <summary> — ex. "Analyse et données" */
  summary: string;
  /** Contenu du panneau repliable (textes réels + partage) — ReactNode */
  content: ReactNode;
  /** Client-only analytics hook, invoked when the native panel opens. */
  onToggle?: (open: boolean) => void;
}

export interface PredictionCardCompactProps {
  data: ConceptCPrediction;
  /** Override des libellés FR pour EN / AR (voir README) */
  labels?: Partial<ConceptCLabels>;
  /** Actions déjà actives côté client via PredictionCardCompactInteractive
   *  (liste sérialisable — jamais des fonctions). Une action listée sans URL
   *  rend un bouton réellement actif, délégué au handler client. */
  liveActions?: ConceptCAction[];
  className?: string;
  /* ── Slots d'intégration (ReactNode sérialisables) ──
     La carte reste sans état ni handler : le parent fournit des éléments
     prêts à rendre (ex. TeamLogo réel, teaser VIP, lien VIP marché absent). */
  /** Logo réel du domicile (sinon pastille initiales de `data.homeLogo`) */
  homeLogoSlot?: ReactNode;
  /** Logo réel de l'extérieur */
  awayLogoSlot?: ReactNode;
  /** Compte à rebours avant coup d'envoi (données réelles, role="status") */
  countdownLabel?: string;
  /** Ligne de provenance composée côté parent (source réelle + échantillon) */
  provenanceLabel?: string;
  /** Emplacement VIP du site (ex. VipMarketTeaser) — rendu après les cotes */
  vipTeaserSlot?: ReactNode;
  /** Marché principal absent → remplacement explicite (ex. MissingMarketVipLink) */
  missingMarketSlot?: ReactNode;
  /** Panneau d'analyse repliable natif (<details>, zéro JS). Présent → le
   *  bouton « Analyse » autonome n'est pas rendu (une seule affordance). */
  analysisPanel?: ConceptCAnalysisPanel;
  /** Marchés étendus réels (buts par équipe, corners, cartons, score exact,
   *  buteur) — rendus en bandeau compact après les marchés principaux. */
  extraMarkets?: ConceptCExtraMarketRow[];
  /** false → masque le badge « #id » (défaut : true, maquettes de démo) */
  showIdBadge?: boolean;
  dataAttributes?: { 'data-match'?: string; 'data-match-date'?: string; 'data-match-league'?: string; 'data-kickoff'?: string }
  /** Marché sélectionné (décision claire) — état porté par le parent client,
   *  la carte reste sans handler : clic délégué via [data-cc3-market]. */
  selectedMarketId?: string;
  /** Retour visuel du bouton Copier, porté par le parent client. */
  copied?: boolean;
  /** Échec honnête du presse-papiers, porté par le parent client. */
  copyFailed?: boolean;
}

function Logo({ logo, alt }: { logo?: ConceptCLogo; alt: string }) {
  if (!logo) return null;
  return (
    <span
      className={`cc3-logo${logo.light ? " cc3-logo--lt" : ""}`}
      style={{ ["--cc3-la" as string]: logo.from, ["--cc3-lb" as string]: logo.to }}
      aria-label={alt}
      role="img"
    >
      {logo.initials}
    </span>
  );
}

function Team({
  name,
  logo,
  logoSlot,
  score,
  form,
  away,
}: {
  name: string;
  logo?: ConceptCLogo;
  /** Logo réel fourni par le parent (ex. TeamLogo du site) — prioritaire */
  logoSlot?: ReactNode;
  score?: number | string;
  /** forme réelle localisée (V/N/D, W/D/L…) — pastilles sous le nom */
  form?: ConceptCFormLetter[];
  away?: boolean;
}) {
  const badge = logoSlot ?? <Logo logo={logo} alt={name} />;
  const formPills = form && form.length > 0 ? (
    <span className="cc3-form" aria-hidden="true">
      {form.slice(-5).map((item, i) => (
        <i key={`${i}-${item.letter}`} data-form={item.kind}>{item.letter}</i>
      ))}
    </span>
  ) : null;
  return (
    <div className={`cc3-team${away ? " cc3-team--away" : ""}`}>
      {!away && badge}
      {!away && score !== undefined && <span className="cc3-score">{score}</span>}
      <span className="cc3-tcol">
        <span className="cc3-tname" title={name}>{name}</span>
        {formPills}
      </span>
      {away && score !== undefined && <span className="cc3-score">{score}</span>}
      {away && badge}
    </div>
  );
}

function MarketRow({
  market,
  labels,
  selected,
}: {
  market: ConceptCMarketRow;
  labels: ConceptCLabels;
  selected?: boolean;
}) {
  const other = market.otherLabel ?? (market.pick === "oui" ? labels.no : labels.yes);
  const probClamped = Math.max(0, Math.min(100, market.prob));
  return (
    <button
      type="button"
      className={`cc3-mkt${selected ? " cc3-mkt--selected" : ""}`}
      data-market={market.id}
      data-cc3-market={market.id}
      aria-pressed={selected ? true : false}
      aria-label={`${market.ariaName ?? stripCardEmoji(market.name)} · ${market.pick === "oui" ? labels.yes : labels.no} ${Math.round(probClamped)}%${market.odds ? ` · ${labels.odds} ${market.odds}` : ""}`}
    >
      <span className="cc3-market-heading">
        <span className="cc3-mname">{market.id === "O2.5" ? (
          <span className="cc3-visiona-mini" aria-hidden="true">
            <img src="/visiona-robot.svg" width={22} height={22} alt="" draggable={false} loading="lazy" decoding="async" />
            {labels.greeting && <span className="cc3-visiona-hello">{labels.greeting}</span>}
          </span>
        ) : <span className="cc3-ball" aria-hidden="true"><PremiumIcon name="ball" size={14} /></span>}{stripCardEmoji(market.name)}</span>
        {market.primary && labels.probabilityLabel && <span className="cc3-prob-label">{stripCardEmoji(labels.probabilityLabel)}</span>}
      </span>
      <span className={`cc3-side cc3-side--on cc3-side--${market.pick}`} data-pick={market.pick}>
        {market.pick === "oui"
          ? <><Check size={12} strokeWidth={2.8} aria-hidden="true" />{stripCardEmoji(labels.yes)}</>
          : <><X size={12} strokeWidth={2.8} aria-hidden="true" />{stripCardEmoji(labels.no)}</>}
      </span>
      <div
        className="cc3-bar"
        role="progressbar"
        aria-valuenow={Math.round(probClamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${market.ariaName ?? market.name} ${Math.round(probClamped)}%`}
      >
        <i style={{ width: `${probClamped}%` }} />
      </div>
      <span className="cc3-pct">{Math.round(probClamped)}%</span>
      <span className="cc3-modds" aria-hidden="true">{market.odds ?? "—"}</span>
      {selected && <span className="cc3-mcheck" aria-hidden="true"><Check size={12} strokeWidth={3} /></span>}
      <span className={`cc3-side cc3-side--other cc3-side--${market.pick === "oui" ? "non" : "oui"}`}>
        {stripCardEmoji(other)} {Math.round(Math.max(0, Math.min(100, market.probOther)))}%
      </span>
    </button>
  );
}

function OddsTile({ tile }: { tile: ConceptCOddsTile }) {
  return (
    <div className={`cc3-otile${tile.hot ? " cc3-otile--hot" : ""}`}>
      <span className="cc3-olabel">{tile.label}</span>
      <b>{tile.value}</b>
    </div>
  );
}

function OddsSource({ source }: { source: ConceptCOddsSource }) {
  return (
    <div className={`cc3-src${source.best ? " cc3-src--best" : ""}`}>
      <span className="cc3-slabel">
        {source.book}
        {source.best && <Star size={11} fill="currentColor" aria-label="Best odds" />}
      </span>
      <b>{source.value}</b>
    </div>
  );
}

export type ConceptCAction = "match" | "analyse" | "unlock";

function ActionButton({
  variant,
  label,
  href,
  action,
  liveActions,
  unavailableTitle,
}: {
  variant: "ghost" | "solid" | "vip";
  label: string;
  href?: string;
  /** Identifiant pour la délégation client (PredictionCardCompactInteractive) */
  action: ConceptCAction;
  liveActions?: ConceptCAction[];
  unavailableTitle: string;
}) {
  const cls = `cc3-btn cc3-btn--${variant}`;
  const ActionIcon = action === "match" ? ClipboardList : BrainCircuit;
  /* Bouton Débloquer VIP : icône VISIONA petite et lisible (20 px),
     décorative (alt vide) car le libellé texte porte l'annonce accessible. */
  const icon = action === "unlock"
    ? <img src="/visiona-logo.svg" width={20} height={20} alt="" aria-hidden="true" draggable={false} style={{ display: "block", flex: "none", borderRadius: "50%", objectFit: "cover" }} />
    : <ActionIcon size={14} strokeWidth={2.1} aria-hidden="true" />;
  if (href) {
    return (
      <a className={cls} href={href} data-cc3-action={action}>
        {icon}{stripCardEmoji(label)}
      </a>
    );
  }
  if (liveActions?.includes(action)) {
    /* Un handler client est branché pour cette action (wrapper) : bouton
       réellement actif, sans aria-disabled, clic délégué au parent client. */
    return (
      <button type="button" className={cls} data-cc3-action={action}>
        {icon}{stripCardEmoji(label)}
      </button>
    );
  }
  /* Pas d'URL ni de handler client : action explicitement indisponible.
     Le bouton reste focusable (annonce "indisponible" aux lecteurs d'écran
     via aria-disabled + title) mais aucune navigation ni handler fantôme. */
  return (
    <button
      type="button"
      className={`${cls} cc3-btn--na`}
      data-cc3-action={action}
      aria-disabled="true"
      title={unavailableTitle}
    >
      {icon}{stripCardEmoji(label)}
    </button>
  );
}

export function PredictionCardCompact({
  data,
  labels: labelsOverride,
  liveActions,
  className,
  homeLogoSlot,
  awayLogoSlot,
  countdownLabel,
  provenanceLabel,
  vipTeaserSlot,
  missingMarketSlot,
  analysisPanel,
  extraMarkets,
  showIdBadge = true,
  dataAttributes,
  selectedMarketId,
  copied,
  copyFailed,
}: PredictionCardCompactProps) {
  const labels = { ...DEFAULT_LABELS, ...labelsOverride };
  const {
    status,
    minute,
    vipLocked,
    vipUnlocked,
    topPick,
    results,
    verdict,
    oddsSources,
    oddsSourcesNote,
    oddsBestLabel,
    oddsBestTiles,
  } = data;

  const badgeLive = minute ? `${labels.live} · ${minute}` : labels.live;
  const cardVariant = vipLocked || vipUnlocked ? "cc3-card--vip" : topPick ? "cc3-card--hot" : "";
  const isFinished = status === "finished";
  const hasMarkets = data.markets.length > 0;
  const hasSources = !!oddsSources && oddsSources.length > 0;
  const hasResults = isFinished && !!results && results.length > 0;
  const hasExtraMarkets = !!extraMarkets && extraMarkets.length > 0;
  /* N'afficher que les scores réellement transmis : un tiret ne doit jamais
     être pris pour une valeur de score publiée. */
  const homeScore = data.homeScore;
  const awayScore = data.awayScore;
  /* Le bouton « Analyse » autonome n'existe que si une destination réelle
     existe (ancre ou handler client). Un panneau d'analyse repliable le
     remplace : une seule affordance, jamais deux contrôles pour la même
     fonction, jamais un bouton mort. */
  const showAnalyseAction = analysisPanel
    ? false
    : !!data.analysisUrl || !!liveActions?.includes("analyse");

  /* Décision claire : le secondaire (marchés étendus, cotes 1·N·2, confiance)
     vit dans l'analyse dépliable quand elle existe ; sans panneau, il reste
     visible — aucune donnée n'est cachée sans affordance pour l'ouvrir. */
  const extraStrip = hasExtraMarkets ? (
    <div className="cc3-xstrip" aria-label={labels.extraMarketsAria}>
      {extraMarkets!.map((row) => (
        <div className="cc3-xchip" key={row.id}>
          <span className="cc3-xchip-label">{stripCardEmoji(row.label)}</span>
          {row.locked ? (
            <strong style={{ display: "inline-flex", alignItems: "center", gap: 3 }} aria-label={`${stripCardEmoji(row.label)} · ${stripCardEmoji(labels.vipBadge)}`}><LockKeyhole size={12} aria-hidden="true" />•-•</strong>
          ) : (
            <>
              <strong className={stripCardEmoji(row.selection ?? "") === stripCardEmoji(labels.yes) ? "cc3-yn cc3-yn--oui" : stripCardEmoji(row.selection ?? "") === stripCardEmoji(labels.no) ? "cc3-yn cc3-yn--non" : undefined}>{row.selection}</strong>
              {typeof row.prob === "number" && Number.isFinite(row.prob) && (
                <span className="cc3-xchip-prob">{Math.round(Math.max(0, Math.min(100, row.prob)))}%</span>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  ) : null;
  const oddsDetail = !vipLocked && !(isFinished && verdict) ? (
    <>
      {(data.oddsLabel || data.oddsUpdatedAt) && (
        <div className="cc3-oddsline">
          <b><Banknote size={13} aria-hidden="true" />{stripCardEmoji(data.oddsLabel ?? "Cotes")}</b>
          {data.oddsUpdatedAt && <span>{data.oddsUpdatedAt}</span>}
        </div>
      )}
      {data.odds && data.odds.length > 0 && (
        <div className="cc3-otiles">
          {data.odds.map((t, i) => (
            <OddsTile key={`${i}-${t.label}`} tile={t} />
          ))}
        </div>
      )}
      {oddsBestLabel && oddsBestTiles && oddsBestTiles.length > 0 && (
        <>
          <div className="cc3-oddsline">
            <b><Star size={12} fill="currentColor" aria-hidden="true" />{stripCardEmoji(oddsBestLabel)}</b>
          </div>
          <div className="cc3-otiles">
            {oddsBestTiles.map((t, i) => (
              <OddsTile key={`${i}-${t.label}`} tile={t} />
            ))}
          </div>
        </>
      )}
      {data.confidenceLabel && (
        <div className="cc3-oddsline">
          <span><ChartNoAxesCombined size={13} aria-hidden="true" />{stripCardEmoji(data.confidenceLabel)}</span>
          {data.confidenceValue && <b>{data.confidenceValue}</b>}
        </div>
      )}
    </>
  ) : null;

  // Un marché verrouillé seul ne crée jamais de panneau dépliable : il reste
  // visible en chip cadenassé, sans affordance qui dévoilerait quoi que ce soit.
  const hasUnlockedExtra = !!extraMarkets?.some((row) => !row.locked);
  const hasSecondaryDetail = !analysisPanel && !vipLocked && !(isFinished && verdict) && Boolean(hasUnlockedExtra || data.odds?.length || oddsBestTiles?.length || data.confidenceLabel);

  return (
    <article
      className={`cc3-card${cardVariant ? ` ${cardVariant}` : ""}${className ? ` ${className}` : ""}`}
      data-match-id={data.id}
      data-status={status}
      aria-label={`${data.home} vs ${data.away} · ${data.league}`}
      {...dataAttributes}
    >
      {/* Bandeau : ligue · horodatage · chips · badges */}
      <div className="cc3-top">
        <span className="cc3-league"><Trophy size={13} aria-hidden="true" />{data.league}</span>
        <span className="cc3-sep">·</span>
        <span className="cc3-kickoff"><Clock3 size={13} aria-hidden="true" />{data.kickoff}</span>
        {data.dayLabel && (
          <>
            <span className="cc3-sep">·</span>
            <span className="cc3-day">{data.dayLabel}</span>
          </>
        )}
        {countdownLabel && (
          <span className="cc3-countdown" role="status"><Hourglass size={12} aria-hidden="true" />{stripCardEmoji(countdownLabel)}</span>
        )}
        <span className="cc3-grow" />
        {data.stats && data.stats.length > 0 ? (
          <span className="cc3-statrow">
            {data.stats.map((s, i) => (
              <i key={`${i}-${s}`}>{s}</i>
            ))}
          </span>
        ) : (
          data.chips &&
          data.chips.length > 0 && (
            <span className="cc3-chips">
              {data.chips.map((c, i) => (
                <i key={`${i}-${c}`}>{stripCardEmoji(c)}</i>
              ))}
            </span>
          )
        )}
        {topPick && <span className="cc3-badge cc3-badge--fire"><Flame size={12} aria-hidden="true" />{stripCardEmoji(labels.topPickBadge)}</span>}
        {vipUnlocked && <span className="cc3-badge cc3-badge--vip"><Gem size={12} aria-hidden="true" />{stripCardEmoji(labels.vipUnlockedBadge)}</span>}
        {vipLocked && <span className="cc3-badge cc3-badge--vip"><LockKeyhole size={11} aria-hidden="true" />{stripCardEmoji(labels.vipBadge)}</span>}
        {status === "upcoming" && <span className="cc3-badge cc3-badge--soon"><Clock3 size={12} aria-hidden="true" />{stripCardEmoji(labels.soon)}</span>}
        {status === "live" && <span className="cc3-badge cc3-badge--live"><Zap size={12} aria-hidden="true" />{stripCardEmoji(badgeLive)}</span>}
        {isFinished && <span className="cc3-badge cc3-badge--done"><Flag size={12} aria-hidden="true" />{stripCardEmoji(labels.done)}</span>}
        {showIdBadge && <span className="cc3-mnum">#{data.id}</span>}
      </div>

      {/* Corps 3 colonnes */}
      <div className="cc3-main">
        {/* Équipes */}
        <div className="cc3-teams">
          <Team name={data.home} logo={data.homeLogo} logoSlot={homeLogoSlot} score={homeScore} form={data.homeForm} />
          <span className="cc3-vs">VS</span>
          <Team name={data.away} logo={data.awayLogo} logoSlot={awayLogoSlot} score={awayScore} form={data.awayForm} away />
        </div>

        {/* Marchés / résultats / comparateur */}
        <div className="cc3-markets">
          {hasResults && (
            <div className="cc3-result">
              {results!.map((r, i) => (
                <div className="cc3-rrow" key={`${i}-${r.name}-${r.note}`}>
                  {stripCardEmoji(r.name)}
                  <span className={`cc3-res ${r.status ? `cc3-res--${r.status}` : r.ok ? "cc3-res--ok" : "cc3-res--no"}`}>{r.note}</span>
                </div>
              ))}
            </div>
          )}
          {hasSources && (
            <>
              <div className="cc3-srcgrid">
                {oddsSources!.map((s, i) => (
                  <OddsSource key={`${i}-${s.book}`} source={s} />
                ))}
              </div>
              {oddsSourcesNote && <div className="cc3-src-note">{oddsSourcesNote}</div>}
            </>
          )}
          {hasMarkets &&
            data.markets.map((m) => (
              <MarketRow key={`${m.id}-${m.name}`} market={m} labels={labels} selected={selectedMarketId === m.id} />
            ))}
          {missingMarketSlot && <div className="cc3-mmrow">{missingMarketSlot}</div>}
          {!analysisPanel && !hasSecondaryDetail && extraStrip}
          {!hasResults && !hasMarkets && !hasSources && !missingMarketSlot && !hasExtraMarkets && (
            <div className="cc3-empty">{labels.noMarkets}</div>
          )}
        </div>

        {/* Actions */}
        <div className="cc3-act">
          {isFinished && verdict ? (
            <div className="cc3-verdict">
              <Check size={13} aria-hidden="true" />{stripCardEmoji(verdict.label)}
              {verdict.note && <small>{verdict.note}</small>}
            </div>
          ) : vipLocked ? (
            <>
              {(data.oddsLabel || data.oddsUpdatedAt) && (
                <div className="cc3-oddsline">
                  <b><Banknote size={13} aria-hidden="true" />{stripCardEmoji(data.oddsLabel ?? "Cotes")}</b>
                  {data.oddsUpdatedAt && <span>{data.oddsUpdatedAt}</span>}
                </div>
              )}
              <div className="cc3-otiles cc3-otiles--viplock">
                {(data.odds ?? []).map((t, i) => (
                  <OddsTile key={`${i}-${t.label}`} tile={t} />
                ))}
                <div className="cc3-vipcover">
                  <span><Gem size={13} aria-hidden="true" />{stripCardEmoji(labels.vipLockedOdds)}</span>
                  <ActionButton
                    variant="vip"
                    label={labels.unlock}
                    href={data.unlockUrl}
                    action="unlock"
                    liveActions={liveActions}
                    unavailableTitle={labels.unavailable}
                  />
                </div>
              </div>
            </>
          ) : (
            !analysisPanel && !hasSecondaryDetail && oddsDetail
          )}
          {vipTeaserSlot && <div className="cc3-vipslot">{vipTeaserSlot}</div>}
          {provenanceLabel && !analysisPanel && !hasSecondaryDetail && (
            <div className="cc3-prov" dir="ltr">
              <span>{provenanceLabel}</span>
            </div>
          )}
          <div className="cc3-arow">
            {hasMarkets && !isFinished && (
              <button
                type="button"
                className={`cc3-btn cc3-btn--ghost cc3-btn--copy${copyFailed ? " cc3-btn--copy-failed" : ""}`}
                data-cc3-action="copy"
                data-copy-state={copied ? "success" : copyFailed ? "failed" : "idle"}
                aria-live="polite"
              >
                {copied
                  ? <><Check size={14} strokeWidth={2.4} aria-hidden="true" />{stripCardEmoji(labels.copied)}</>
                  : copyFailed
                    ? <><X size={14} strokeWidth={2.4} aria-hidden="true" />{stripCardEmoji(labels.copyFailed ?? "Échec de la copie")}</>
                    : <><Copy size={14} strokeWidth={2.1} aria-hidden="true" />{stripCardEmoji(labels.copy)}</>}
              </button>
            )}
            {showAnalyseAction && (
              <ActionButton
                variant={vipUnlocked ? "vip" : "ghost"}
                label={vipUnlocked ? labels.analyseVip : labels.analyse}
                href={data.analysisUrl}
                action="analyse"
                liveActions={liveActions}
                unavailableTitle={labels.unavailable}
              />
            )}
            <ActionButton
              variant="solid"
              label={labels.matchSheet}
              href={data.matchUrl}
              action="match"
              liveActions={liveActions}
              unavailableTitle={labels.unavailable}
            />
          </div>
        </div>
      </div>

      {/* Panneau d'analyse repliable — <details> natif, zéro JS, RTL OK */}
      {(analysisPanel || hasSecondaryDetail) && (
        <details className="cc3-details" onToggle={event => analysisPanel?.onToggle?.(event.currentTarget.open)}>
          <summary>
            <span className="cc3-analysis-summary"><BrainCircuit size={14} aria-hidden="true" />{stripCardEmoji(analysisPanel?.summary ?? data.oddsLabel ?? labels.odds)}</span>
            <svg className="cc3-details-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <div className="cc3-details-body">
            {extraStrip}
            {oddsDetail}
            {analysisPanel?.content}
            {provenanceLabel && (
              <div className="cc3-prov" dir="ltr">
                <span>{provenanceLabel}</span>
              </div>
            )}
          </div>
        </details>
      )}
    </article>
  );
}

export default PredictionCardCompact;
