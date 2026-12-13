/**
 * ════════════════════════════════════════════════════════════════════════════
 * Concept C — PredictionCardCompact
 * Carte de match compacte premium (≈120 px desktop), design "Minimaliste
 * Data Terminal", couleurs 100 % alignées sur le design system du site
 * (src/app/globals.css — Phase 6 approuvée : fond #0a111a, cyan analytique
 * #63c6d7, VIP lavande #8B8DD6, WIN vert #4CC38A, LIVE ambre #FFB86B,
 * CTA ivoire #f1efe8).
 *
 * Composant 100 % présentationnel : aucune donnée n'est calculée ici, aucune
 * route ni métadonnée n'est modifiée. Sans état ni effet → utilisable tel quel
 * dans un Server Component ; les handlers optionnels (onUnlock) activent
 * l'interactivité côté client du parent.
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
  oddsSources?: ConceptOddsSourceAlias[];
  oddsSourcesNote?: string;
  /** libellé "Meilleure cote ⭐" dans la colonne actions */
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

/** Alias de compatibilité */
export type ConceptOddsSourceAlias = ConceptCOddsSource;

export interface ConceptCLabels {
  analyse: string;
  matchSheet: string;
  unlock: string;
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
  matchSheet: "📋 Fiche du match",
  unlock: "Débloquer",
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
  /** Handlers facultatifs — rend le composant interactif côté client */
  onAnalyse?: () => void;
  onMatchSheet?: () => void;
  onUnlock?: () => void;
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
  return (
    <div className="cc3-mkt">
      <span className="cc3-mname">{market.name}</span>
      <span className="cc3-side cc3-side--on">
        {market.pick === "oui" ? `✅ ${labels.yes}` : `✖️ ${other}`}
      </span>
      <div className="cc3-bar">
        <i style={{ width: `${Math.max(0, Math.min(100, market.prob))}%` }} />
      </div>
      <span className="cc3-pct">{Math.round(market.prob)}%</span>
      <span className="cc3-side">
        {other} {Math.round(market.probOther)}%
      </span>
    </div>
  );
}

function OddsTile({ tile }: { tile: ConceptCOddsTile }) {
  return (
    <div className={`cc3-otile${tile.hot ? " cc3-otile--hot" : ""}`}>
      <label>{tile.label}</label>
      <b>{tile.value}</b>
    </div>
  );
}

function ActionButton({
  variant,
  label,
  href,
  onClick,
}: {
  variant: "ghost" | "solid" | "vip";
  label: string;
  href?: string;
  onClick?: () => void;
}) {
  const cls = `cc3-btn cc3-btn--${variant}`;
  if (href) {
    return (
      <a className={cls} href={href}>
        {label}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      {label}
    </button>
  );
}

export function PredictionCardCompact({
  data,
  labels: labelsOverride,
  onAnalyse,
  onMatchSheet,
  onUnlock,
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
    oddsBestTiles,
  } = data;

  const badgeLive = minute ? `${labels.live} · ${minute}` : labels.live;
  const cardVariant = vipLocked || vipUnlocked ? "cc3-card--vip" : topPick ? "cc3-card--hot" : "";
  const isFinished = status === "finished";

  return (
    <article
      className={`cc3-card${cardVariant ? ` ${cardVariant}` : ""}${className ? ` ${className}` : ""}`}
      data-match-id={data.id}
      data-status={status}
    >
      {/* Bandeau : ligue · horodatage · chips · badges */}
      <div className="cc3-top">
        <span className="cc3-league">🏆 {data.league}</span>
        <span className="cc3-sep">·</span>
        <span>⏰ {data.kickoff}</span>
        <span className="cc3-grow" />
        {data.stats && data.stats.length > 0 ? (
          <span className="cc3-statrow">
            {data.stats.map((s) => (
              <i key={s}>{s}</i>
            ))}
          </span>
        ) : (
          data.chips &&
          data.chips.length > 0 && (
            <span className="cc3-chips">
              {data.chips.map((c) => (
                <i key={c}>{c}</i>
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
          <Team name={data.home} logo={data.homeLogo} score={data.homeScore} />
          <span className="cc3-vs">VS</span>
          <Team name={data.away} logo={data.awayLogo} score={data.awayScore} away />
        </div>

        {/* Marchés / résultats / comparateur */}
        <div className="cc3-markets">
          {isFinished && results ? (
            <div className="cc3-result">
              {results.map((r) => (
                <div className="cc3-rrow" key={r.name}>
                  {r.name}
                  <span className={`cc3-res ${r.ok ? "cc3-res--ok" : "cc3-res--no"}`}>{r.note}</span>
                </div>
              ))}
            </div>
          ) : (
            <>
              {oddsSources && oddsSources.length > 0 && (
                <div className="cc3-srcgrid">
                  {oddsSources.map((s) => (
                    <div className={`cc3-src${s.best ? " cc3-src--best" : ""}`} key={s.book}>
                      <label>
                        {s.book}
                        {s.best ? " ⭐" : ""}
                      </label>
                      <b>{s.value}</b>
                    </div>
                  ))}
                </div>
              )}
              {data.markets.map((m) => (
                <MarketRow market={m} labels={labels} key={m.id} />
              ))}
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
                  {(data.odds ?? []).map((t) => (
                    <OddsTile tile={t} key={t.label} />
                  ))}
                  <div className="cc3-vipcover">
                    <span>{labels.vipLockedOdds}</span>
                    <ActionButton variant="vip" label={labels.unlock} href={data.unlockUrl} onClick={onUnlock} />
                  </div>
                </div>
              ) : (
                data.odds &&
                data.odds.length > 0 && (
                  <div className="cc3-otiles">
                    {data.odds.map((t) => (
                      <OddsTile tile={t} key={t.label} />
                    ))}
                  </div>
                )
              )}
              {oddsBestTiles && oddsBestTiles.length > 0 && (
                <div className="cc3-otiles">
                  {oddsBestTiles.map((t) => (
                    <OddsTile tile={t} key={t.label} />
                  ))}
                </div>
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
              label={vipUnlocked ? "🧠 Analyse VIP détaillée" : labels.analyse}
              href={data.analysisUrl}
              onClick={onAnalyse}
            />
            <ActionButton variant="solid" label={labels.matchSheet} href={data.matchUrl} onClick={onMatchSheet} />
          </div>
        </div>
      </div>
    </article>
  );
}

export default PredictionCardCompact;
