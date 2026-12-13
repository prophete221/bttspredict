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
 *   Ce fichier est volontairement SANS "use client" et SANS props fonction.
 *   - Aucun event handler, aucun état, aucun effet → le composant est un
 *     Server Component pur : il peut recevoir `data` directement d'un
 *     Server Component sans aucune erreur de sérialisation.
 *   - Les actions portent un attribut `data-cc3-action` ("match" | "analyse"
 *     | "unlock"). L'interactivité JavaScript est assurée par
 *     PredictionCardCompactInteractive.tsx ("use client"), qui délègue les
 *     clics vers les handlers du parent client. Voir README.md.
 *   - Sans URL fournie, l'action rend un bouton aria-disabled explicitement
 *     titré « indisponible » — jamais un bouton décoratif silencieux.
 *
 * Variantes couvertes (props) :
 *   status "upcoming" | "live" | "finished"
 *   vipLocked / vipUnlocked      → cover cotes verrouillées / accès VIP
 *   topPick                      → badge 🔥 + bordure cyan
 *   oddsSources                  → comparateur multi-bookmakers
 *   markets / results / verdict  → marchés à venir ou résultats validés
 *
 * Feuille de style : concept-c.css (préfixe .cc3-, import à faire une fois,
 * ex. dans le composant parent ou le layout — voir README.md).
 * ════════════════════════════════════════════════════════════════════════════ */

export type ConceptCStatus = "upcoming" | "live" | "finished";
export type ConceptCSide = "oui" | "non";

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
  /** ex. "🎯 BTTS" ou "🎯 Over 2.5" */
  name: string;
  pick: ConceptCSide;
  /** probabilité du pick, 0–100 */
  prob: number;
  /** probabilité adverse, affichée à droite (ex. "Non 32%") */
  probOther: number;
  /** libellé du côté adverse, ex. "Non" */
  otherLabel?: string;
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
  /** ex. "🎯 BTTS" */
  name: string;
  ok: boolean;
  /** ex. "✅ Oui · 2 buts marqués" */
  note: string;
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
  status: ConceptCStatus;
  /** minute live, ex. "67'" */
  minute?: string;
  home: string;
  away: string;
  homeLogo?: ConceptCLogo;
  awayLogo?: ConceptCLogo;
  homeScore?: number | string;
  awayScore?: number | string;
  markets: ConceptCMarketRow[];
  /** libellé oddsline, ex. "💰 Cotes · Pinnacle" */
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
}

const DEFAULT_LABELS: ConceptCLabels = {
  analyse: "🧠 Analyse",
  analyseVip: "🧠 Analyse VIP détaillée",
  matchSheet: "📋 Fiche du match",
  unlock: "Débloquer",
  unavailable: "Action indisponible — lien non configuré",
  noMarkets: "Marchés en préparation — aucune donnée disponible",
  vipLockedOdds: "💎 Cotes réservées VIP 🔒",
  vipBadge: "💎 VIP 🔒",
  vipUnlockedBadge: "💎 VIP · Débloqué",
  topPickBadge: "🔥 Top pick",
  soon: "À venir",
  live: "⚡ LIVE",
  done: "🏁 Terminé",
  yes: "Oui",
  no: "Non",
};

export interface PredictionCardCompactProps {
  data: ConceptCPrediction;
  /** Override des libellés FR pour EN / AR (voir README) */
  labels?: Partial<ConceptCLabels>;
  /** Actions déjà actives côté client via PredictionCardCompactInteractive
   *  (liste sérialisable — jamais des fonctions). Une action listée sans URL
   *  rend un bouton réellement actif, délégué au handler client. */
  liveActions?: ConceptCAction[];
  className?: string;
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
  score,
  away,
}: {
  name: string;
  logo?: ConceptCLogo;
  score?: number | string;
  away?: boolean;
}) {
  return (
    <div className={`cc3-team${away ? " cc3-team--away" : ""}`}>
      {!away && <Logo logo={logo} alt={name} />}
      {!away && score !== undefined && <span className="cc3-score">{score}</span>}
      <span className="cc3-tname">{name}</span>
      {away && score !== undefined && <span className="cc3-score">{score}</span>}
      {away && <Logo logo={logo} alt={name} />}
    </div>
  );
}

function MarketRow({
  market,
  labels,
}: {
  market: ConceptCMarketRow;
  labels: ConceptCLabels;
}) {
  const other = market.otherLabel ?? labels.no;
  const probClamped = Math.max(0, Math.min(100, market.prob));
  return (
    <div className="cc3-mkt">
      <span className="cc3-mname">{market.name}</span>
      <span className="cc3-side cc3-side--on">
        {market.pick === "oui" ? `✅ ${labels.yes}` : `✖️ ${other}`}
      </span>
      <div
        className="cc3-bar"
        role="progressbar"
        aria-valuenow={Math.round(probClamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${market.name} ${Math.round(probClamped)}%`}
      >
        <i style={{ width: `${probClamped}%` }} />
      </div>
      <span className="cc3-pct">{Math.round(probClamped)}%</span>
      <span className="cc3-side">
        {other} {Math.round(Math.max(0, Math.min(100, market.probOther)))}%
      </span>
    </div>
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
        {source.best ? " ⭐" : ""}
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
  if (href) {
    return (
      <a className={cls} href={href} data-cc3-action={action}>
        {label}
      </a>
    );
  }
  if (liveActions?.includes(action)) {
    /* Un handler client est branché pour cette action (wrapper) : bouton
       réellement actif, sans aria-disabled, clic délégué au parent client. */
    return (
      <button type="button" className={cls} data-cc3-action={action}>
        {label}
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
      {label}
    </button>
  );
}

export function PredictionCardCompact({
  data,
  labels: labelsOverride,
  liveActions,
  className,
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
  /* Match terminé sans score transmis → tiret explicite, jamais un vide. */
  const homeScore = data.homeScore ?? (isFinished ? "–" : undefined);
  const awayScore = data.awayScore ?? (isFinished ? "–" : undefined);

  return (
    <article
      className={`cc3-card${cardVariant ? ` ${cardVariant}` : ""}${className ? ` ${className}` : ""}`}
      data-match-id={data.id}
      data-status={status}
      aria-label={`${data.home} vs ${data.away} · ${data.league}`}
    >
      {/* Bandeau : ligue · horodatage · chips · badges */}
      <div className="cc3-top">
        <span className="cc3-league">🏆 {data.league}</span>
        <span className="cc3-sep">·</span>
        <span>⏰ {data.kickoff}</span>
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
                <i key={`${i}-${c}`}>{c}</i>
              ))}
            </span>
          )
        )}
        {topPick && <span className="cc3-badge cc3-badge--fire">{labels.topPickBadge}</span>}
        {vipUnlocked && <span className="cc3-badge cc3-badge--vip">{labels.vipUnlockedBadge}</span>}
        {vipLocked && <span className="cc3-badge cc3-badge--vip">{labels.vipBadge}</span>}
        {status === "upcoming" && <span className="cc3-badge cc3-badge--soon">{labels.soon}</span>}
        {status === "live" && <span className="cc3-badge cc3-badge--live">{badgeLive}</span>}
        {isFinished && <span className="cc3-badge cc3-badge--done">{labels.done}</span>}
        <span className="cc3-mnum">#{data.id}</span>
      </div>

      {/* Corps 3 colonnes */}
      <div className="cc3-main">
        {/* Équipes */}
        <div className="cc3-teams">
          <Team name={data.home} logo={data.homeLogo} score={homeScore} />
          <span className="cc3-vs">VS</span>
          <Team name={data.away} logo={data.awayLogo} score={awayScore} away />
        </div>

        {/* Marchés / résultats / comparateur */}
        <div className="cc3-markets">
          {hasResults ? (
            <div className="cc3-result">
              {results!.map((r, i) => (
                <div className="cc3-rrow" key={`${i}-${r.name}`}>
                  {r.name}
                  <span className={`cc3-res ${r.ok ? "cc3-res--ok" : "cc3-res--no"}`}>{r.note}</span>
                </div>
              ))}
            </div>
          ) : (
            <>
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
                  <MarketRow key={`${m.id}-${m.name}`} market={m} labels={labels} />
                ))}
              {!hasMarkets && !hasSources && (
                <div className="cc3-empty">{labels.noMarkets}</div>
              )}
            </>
          )}
        </div>

        {/* Actions */}
        <div className="cc3-act">
          {isFinished && verdict ? (
            <div className="cc3-verdict">
              ✅ {verdict.label}
              {verdict.note && <small>{verdict.note}</small>}
            </div>
          ) : (
            <>
              <div className="cc3-oddsline">
                <b>{data.oddsLabel ?? "💰 Cotes"}</b>
                {data.oddsUpdatedAt && <span>{data.oddsUpdatedAt}</span>}
              </div>
              {vipLocked ? (
                <div className="cc3-otiles cc3-otiles--viplock">
                  {(data.odds ?? []).map((t, i) => (
                    <OddsTile key={`${i}-${t.label}`} tile={t} />
                  ))}
                  <div className="cc3-vipcover">
                    <span>{labels.vipLockedOdds}</span>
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
              ) : (
                data.odds &&
                data.odds.length > 0 && (
                  <div className="cc3-otiles">
                    {data.odds.map((t, i) => (
                      <OddsTile key={`${i}-${t.label}`} tile={t} />
                    ))}
                  </div>
                )
              )}
              {oddsBestLabel && oddsBestTiles && oddsBestTiles.length > 0 && (
                <>
                  <div className="cc3-oddsline">
                    <b>{oddsBestLabel}</b>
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
                  <span>📈 {data.confidenceLabel}</span>
                  {data.confidenceValue && <b>{data.confidenceValue}</b>}
                </div>
              )}
            </>
          )}
          <div className="cc3-arow">
            <ActionButton
              variant={vipUnlocked ? "vip" : "ghost"}
              label={vipUnlocked ? labels.analyseVip : labels.analyse}
              href={data.analysisUrl}
              action="analyse"
              liveActions={liveActions}
              unavailableTitle={labels.unavailable}
            />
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
    </article>
  );
}

export default PredictionCardCompact;
