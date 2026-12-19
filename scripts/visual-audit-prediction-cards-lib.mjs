/**
 * Pure selection helpers for scripts/visual-audit-prediction-cards.mjs.
 *
 * The visual audit must not depend on one fixed competition playing on the
 * feed date (observed 2026-12-19: no Serie A match, so the three fixed
 * Serie A routes rendered zero cards and the audit correctly failed on
 * data, not on card code). These helpers pick the competition routes from
 * the leagues actually present and eligible in the real feed, keeping the
 * same route/capture counts and failing loudly when no valid route set
 * exists. They never weaken an assertion: every selected route still has
 * to render visible cards in every viewport.
 *
 * COMPETITION_DEFINITIONS mirrors src/lib/competition-pages.ts (slug/name)
 * and src/lib/arabic-restored-routes.ts (which competition slugs generate
 * an Arabic page). tests/visual-audit-prediction-cards.test.ts asserts the
 * mirror against those sources so it cannot drift silently.
 */
export const COMPETITION_DEFINITIONS = [
  { slug: "serie-a", name: "Serie A", arAvailable: true },
  { slug: "bundesliga", name: "Bundesliga", arAvailable: true },
  { slug: "eredivisie", name: "Eredivisie", arAvailable: true },
  { slug: "ligue-1", name: "Ligue 1", arAvailable: false },
  { slug: "laliga", name: "LaLiga", arAvailable: true },
  { slug: "liga-portugal", name: "Liga Portugal", arAvailable: false },
  { slug: "2-bundesliga", name: "2. Bundesliga", arAvailable: true },
  { slug: "jupiler-pro-league", name: "Jupiler Pro League", arAvailable: false },
  { slug: "scottish-premiership", name: "Scottish Premiership", arAvailable: true },
  { slug: "premier-league", name: "Premier League", arAvailable: true },
  { slug: "austrian-bundesliga", name: "Austrian Bundesliga", arAvailable: true },
];

const LEAGUE_ALIASES = {
  "primeira liga": "liga-portugal",
  "portuguese primeira liga": "liga-portugal",
  "austria bundesliga": "austrian-bundesliga",
};

const normalize = value => String(value ?? "").trim().toLowerCase().replace(/\s+/g, " ");

export function competitionSlugForLeague(league) {
  const key = normalize(league);
  return COMPETITION_DEFINITIONS.find(definition => normalize(definition.name) === key)?.slug
    || LEAGUE_ALIASES[key]
    || null;
}

function normalizeMarket(value) {
  const market = String(value ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
  if (market === "btts") return "BTTS";
  if (market === "over25" || market === "o25") return "O2.5";
  return null;
}

function normalizeSelection(value) {
  const selection = String(value ?? "").trim().toLowerCase();
  if (selection === "oui" || selection === "yes") return "yes";
  if (selection === "non" || selection === "no") return "no";
  return null;
}

function numericProbability(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 1
    ? value
    : null;
}

/**
 * Same publication gate as getGeminiPicks in src/lib/gemini-predictions.ts:
 * only a single explicitly sourced pick from the pinned model counts.
 */
export function hasEligibleGeminiPick(row) {
  if (!row || typeof row !== "object") return false;
  if (
    row.ai_source !== "gemini-stats-v1" || row.ai_abstain !== false
    || row.ai_model !== "gemini-3.5-flash-lite" || row.ai_response_status !== "pick"
    || row.modelEngine !== "gemini-stats-v1"
  ) return false;
  const market = normalizeMarket(row.ai_market);
  const topLevelMarket = normalizeMarket(row.type);
  const selection = normalizeSelection(row.prediction);
  const probability = numericProbability(row.proba);
  const nested = Array.isArray(row.predictions) ? row.predictions : [];
  if (!market || market !== topLevelMarket || !selection || probability === null || nested.length !== 1) return false;
  const pick = nested[0];
  if (!pick || typeof pick !== "object") return false;
  const pickProbability = numericProbability(pick.proba);
  return pick.modelEngine === "gemini-3.5-flash-lite"
    && normalizeMarket(pick.type) === market
    && normalizeSelection(pick.prediction) === selection
    && pickProbability !== null
    && Math.abs(pickProbability - probability) < 1e-9;
}

/** Dakar calendar date/time to instant; Dakar is UTC+0. */
export function kickoffMs(date, time) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date ?? "")) || !/^\d{2}:\d{2}$/.test(String(time ?? ""))) return null;
  const [year, month, day] = date.split("-").map(Number);
  const [hours, minutes] = time.split(":").map(Number);
  if (month < 1 || month > 12 || day < 1 || day > 31 || hours > 23 || minutes > 59) return null;
  const ms = Date.UTC(year, month - 1, day, hours, minutes, 0, 0);
  // Reject overflowed calendar dates such as 2026-11-31.
  if (new Date(ms).toISOString().slice(0, 10) !== date) return null;
  return ms;
}

/**
 * Eligible competitions in the real feed at the audit clock, mirroring
 * readCurrentCompetitionFeed in src/lib/competition-pages.ts: ESPN-sourced
 * rows only, known competition league, future kickoff at the audit clock,
 * and a validated Gemini pick. Ranked by: a match on the feed date first,
 * then earliest kickoff, then most distinct matches, then definition order.
 */
export function eligibleCompetitions(feed, auditClockISO) {
  const clockMs = Date.parse(auditClockISO || "");
  if (!Number.isFinite(clockMs)) {
    throw new Error(`Visual card audit clock is invalid: ${auditClockISO}`);
  }
  const feedDate = /^\d{4}-\d{2}-\d{2}$/.test(feed?.date || "") ? feed.date : null;
  const rows = [
    ...(Array.isArray(feed?.free) ? feed.free : []),
    ...(Array.isArray(feed?.predictions) ? feed.predictions : []),
  ];
  const bySlug = new Map();
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    if (typeof row.dataSource !== "string" || !/^ESPN(?:_|$)/.test(row.dataSource)) continue;
    if (!String(row.home ?? "").trim() || !String(row.away ?? "").trim()) continue;
    const slug = competitionSlugForLeague(row.league);
    if (!slug) continue;
    const kickoff = kickoffMs(row.date, row.time);
    if (kickoff === null || kickoff <= clockMs) continue;
    if (!hasEligibleGeminiPick(row)) continue;
    const definition = COMPETITION_DEFINITIONS.find(item => item.slug === slug);
    let entry = bySlug.get(slug);
    if (!entry) {
      entry = {
        slug,
        league: definition.name,
        arAvailable: definition.arAvailable,
        definitionIndex: COMPETITION_DEFINITIONS.indexOf(definition),
        fixtures: new Set(),
        earliestKickoffMs: kickoff,
        hasMatchOnFeedDate: false,
      };
      bySlug.set(slug, entry);
    }
    entry.fixtures.add(`${row.date}|${row.time}|${normalize(row.home)}|${normalize(row.away)}`);
    entry.earliestKickoffMs = Math.min(entry.earliestKickoffMs, kickoff);
    entry.hasMatchOnFeedDate ||= feedDate !== null && row.date === feedDate;
  }
  return [...bySlug.values()]
    .map(entry => ({
      slug: entry.slug,
      league: entry.league,
      arAvailable: entry.arAvailable,
      matchCount: entry.fixtures.size,
      earliestKickoff: new Date(entry.earliestKickoffMs).toISOString(),
      hasMatchOnFeedDate: entry.hasMatchOnFeedDate,
      definitionIndex: entry.definitionIndex,
    }))
    .sort((a, b) =>
      Number(b.hasMatchOnFeedDate) - Number(a.hasMatchOnFeedDate)
      || a.earliestKickoff.localeCompare(b.earliestKickoff)
      || b.matchCount - a.matchCount
      || a.definitionIndex - b.definitionIndex)
    .map(({ definitionIndex, ...entry }) => entry);
}

/**
 * Three competition routes, always. Prefer one competition in FR/EN/AR
 * (the historical scope). When the day's eligible competitions generate no
 * Arabic page, fall back to FR/EN of the best competition plus FR of the
 * next one, so the route and capture counts never shrink. When three
 * card-bearing competition routes cannot be assembled, throw: the audit
 * must fail rather than silently capture less.
 */
export function selectCompetitionRoutes(feed, auditClockISO) {
  const eligible = eligibleCompetitions(feed, auditClockISO);
  if (!eligible.length) {
    throw new Error(
      "Visual card audit: no eligible competition with upcoming matches in the real feed "
      + `at audit clock ${auditClockISO}; refusing to capture fewer competition routes`,
    );
  }
  const withArabic = eligible.find(entry => entry.arAvailable);
  let routes;
  let selected;
  if (withArabic) {
    selected = [withArabic];
    routes = [
      { route: `/competitions/${withArabic.slug}`, lang: "fr", kind: "competition" },
      { route: `/en/competitions/${withArabic.slug}`, lang: "en", kind: "competition" },
      { route: `/ar/competitions/${withArabic.slug}`, lang: "ar", kind: "competition" },
    ];
  } else if (eligible.length >= 2) {
    selected = eligible.slice(0, 2);
    routes = [
      { route: `/competitions/${eligible[0].slug}`, lang: "fr", kind: "competition" },
      { route: `/en/competitions/${eligible[0].slug}`, lang: "en", kind: "competition" },
      { route: `/competitions/${eligible[1].slug}`, lang: "fr", kind: "competition" },
    ];
  } else {
    throw new Error(
      `Visual card audit: only ${eligible[0].league} is eligible and it generates no Arabic page; `
      + "cannot assemble 3 competition routes without weakening the audit",
    );
  }
  return { routes, selected, eligible };
}

/**
 * First card that can really prove the interactions: at least two
 * selectable markets, an analysis panel and a copy button. The first card
 * of the day may legitimately carry a single market (observed 2026-12-19),
 * so the audit must search instead of assuming card 0. Returns -1 when no
 * card qualifies; the caller must fail in that case.
 */
export function pickInteractionCardIndex(descriptors) {
  return descriptors.findIndex(descriptor =>
    descriptor
    && descriptor.marketCount >= 2
    && descriptor.hasAnalysis
    && descriptor.hasCopy);
}

/**
 * GitHub Actions annotation line for one audit failure. The detailed job
 * log needs authentication, but annotations are readable through the
 * public API, so a CI-only failure stays diagnosable without weakening
 * any assertion. Escapes the workflow-command data rules.
 */
export function failureAnnotation(failure) {
  const data = `${failure.route} ${failure.viewport}: ${failure.message}`
    .replace(/%/g, "%25")
    .replace(/\r/g, "%0D")
    .replace(/\n/g, "%0A");
  return `::error title=Visual card audit::${data}`;
}
