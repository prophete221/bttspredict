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
 * readCurrentCompetitionFeed in src/lib/competition-pages.ts AND the
 * CompetitionPageContent date tabs: ESPN-sourced rows only, known
 * competition league, future kickoff at the audit clock, a validated
 * Gemini pick, and a match date the page can actually display (audit
 * date +0/+1/+2 — the only three tabs). A future match beyond +2 is
 * present in the feed but renders zero cards (observed 2026-12-21:
 * Premier League at +6 selected by the old selector, six captures
 * failed on main's feed exactly as on the branch). Ranked by: earliest
 * displayable day first, then earliest kickoff, then most distinct
 * matches, then definition order.
 */
export function eligibleCompetitions(feed, auditClockISO) {
  const clockMs = Date.parse(auditClockISO || "");
  if (!Number.isFinite(clockMs)) {
    throw new Error(`Visual card audit clock is invalid: ${auditClockISO}`);
  }
  const feedDate = /^\d{4}-\d{2}-\d{2}$/.test(feed?.date || "") ? feed.date : null;
  const auditDateMs = Date.UTC(
    new Date(clockMs).getUTCFullYear(),
    new Date(clockMs).getUTCMonth(),
    new Date(clockMs).getUTCDate(),
  );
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
    // CompetitionPageContent only renders audit date +0/+1/+2 tabs.
    const dayOffset = Math.round((Date.parse(`${row.date}T00:00:00.000Z`) - auditDateMs) / 86400000);
    if (dayOffset < 0 || dayOffset > 2) continue;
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
        dayOffset,
        hasMatchOnFeedDate: false,
      };
      bySlug.set(slug, entry);
    }
    entry.fixtures.add(`${row.date}|${row.time}|${normalize(row.home)}|${normalize(row.away)}`);
    if (kickoff < entry.earliestKickoffMs) {
      entry.earliestKickoffMs = kickoff;
      entry.dayOffset = dayOffset;
    }
    entry.hasMatchOnFeedDate ||= feedDate !== null && row.date === feedDate;
  }
  return [...bySlug.values()]
    .map(entry => ({
      slug: entry.slug,
      league: entry.league,
      arAvailable: entry.arAvailable,
      matchCount: entry.fixtures.size,
      earliestKickoff: new Date(entry.earliestKickoffMs).toISOString(),
      dayOffset: entry.dayOffset,
      hasMatchOnFeedDate: entry.hasMatchOnFeedDate,
      definitionIndex: entry.definitionIndex,
    }))
    .sort((a, b) =>
      a.dayOffset - b.dayOffset
      || a.earliestKickoff.localeCompare(b.earliestKickoff)
      || b.matchCount - a.matchCount
      || a.definitionIndex - b.definitionIndex)
    .map(({ definitionIndex, ...entry }) => entry);
}

/**
 * Deterministic competition fixture, used ONLY when the real feed cannot
 * prove the competition routes that day: no eligible competition inside
 * the page's +0/+1/+2 window, no way to assemble three routes, or no
 * long team/league name anywhere in the feed for the mandatory
 * long-name states (2026-12-21 main feed: one Premier League match at
 * +6, zero long names — the audit failed on data, identically on main).
 * The fixture is served by request interception for
 * /predictions-competitions.json on competition routes only, is named
 * as a fixture in the manifest/inventory, and every assertion (visible
 * card, readability, overflow, RTL, capture counts) stays identical.
 * It never reaches production data: it exists only inside the audit
 * browser context. Long names are real club/league names chosen for
 * length, with validated-shape Gemini rows so the real publication
 * gate (hasEligibleGeminiPick / getGeminiPicks) accepts them.
 */
export const COMPETITION_FIXTURE = {
  slug: "austrian-bundesliga",
  league: "Austrian Bundesliga",
  home: "FC Red Bull Salzburg",
  away: "SK Sturm Graz",
};

export function buildCompetitionFixtureFeed(auditClockISO) {
  const clockMs = Date.parse(auditClockISO || "");
  if (!Number.isFinite(clockMs)) {
    throw new Error(`Visual card audit clock is invalid: ${auditClockISO}`);
  }
  const date = new Date(clockMs).toISOString().slice(0, 10);
  const row = (type, aiMarket, prediction, proba) => ({
    id: `visual-fixture-${type}`,
    home: COMPETITION_FIXTURE.home,
    away: COMPETITION_FIXTURE.away,
    league: COMPETITION_FIXTURE.league,
    date,
    time: "20:45",
    type,
    dataSource: "ESPN_TEAM_SCHEDULE",
    ai_source: "gemini-stats-v1",
    ai_abstain: false,
    ai_model: "gemini-3.5-flash-lite",
    ai_response_status: "pick",
    modelEngine: "gemini-stats-v1",
    ai_market: aiMarket,
    prediction,
    proba,
    predictions: [{
      type,
      prediction,
      proba,
      confidence: Math.round(proba * 100),
      modelEngine: "gemini-3.5-flash-lite",
    }],
  });
  return {
    date,
    lastUpdated: auditClockISO,
    free: [row("BTTS", "BTTS", "Oui", 0.62), row("Over 2.5", "OVER_25", "Oui", 0.58)],
  };
}

function feedHasLongNames(feed) {
  const teams = new Set();
  const leagues = new Set();
  const walk = value => {
    if (!value || typeof value !== "object") return;
    for (const [key, item] of Object.entries(value)) {
      if (["home", "away"].includes(key) && typeof item === "string") teams.add(item.trim());
      else if (key === "league" && typeof item === "string") leagues.add(item.trim());
      else walk(item);
    }
  };
  walk(feed);
  return {
    longTeam: [...teams].some(name => name.length >= 18),
    longLeague: [...leagues].some(name => name.length >= 18),
  };
}

/**
 * Three competition routes, always. Prefer real-feed routes: one
 * competition in FR/EN/AR, else FR/EN of the best plus FR of the next.
 * Routes carry the dayOffset of their earliest displayable match so the
 * audit clicks the matching date tab instead of assuming today.
 * When the real feed cannot prove the routes/states that day, fall back
 * to the explicit deterministic fixture above (mode: "fixture", with
 * the reason) instead of failing on data or silently capturing less.
 * Capture counts and assertions never shrink in either mode.
 */
export function selectCompetitionRoutes(feed, auditClockISO) {
  const eligible = eligibleCompetitions(feed, auditClockISO);
  const longNames = feedHasLongNames(feed);
  const withArabic = eligible.find(entry => entry.arAvailable);
  let reason = null;
  if (!eligible.length) {
    reason = "no eligible competition inside the page +0/+1/+2 window in the real feed";
  } else if (!withArabic && eligible.length < 2) {
    reason = `only ${eligible[0].league} is eligible inside the window and it generates no Arabic page`;
  } else if (!longNames.longTeam || !longNames.longLeague) {
    reason = "real feed carries no long team/league name for the mandatory long-name states";
  }
  if (reason) {
    const fixtureFeed = buildCompetitionFixtureFeed(auditClockISO);
    const selected = [{
      slug: COMPETITION_FIXTURE.slug,
      league: COMPETITION_FIXTURE.league,
      arAvailable: true,
      matchCount: 1,
      earliestKickoff: `${fixtureFeed.date}T20:45:00.000Z`,
      dayOffset: 0,
      hasMatchOnFeedDate: true,
    }];
    return {
      mode: "fixture",
      reason,
      fixtureFeed,
      routes: [
        { route: `/competitions/${COMPETITION_FIXTURE.slug}`, lang: "fr", kind: "competition", dayOffset: 0 },
        { route: `/en/competitions/${COMPETITION_FIXTURE.slug}`, lang: "en", kind: "competition", dayOffset: 0 },
        { route: `/ar/competitions/${COMPETITION_FIXTURE.slug}`, lang: "ar", kind: "competition", dayOffset: 0 },
      ],
      selected,
      eligible,
    };
  }
  let routes;
  let selected;
  if (withArabic) {
    selected = [withArabic];
    routes = [
      { route: `/competitions/${withArabic.slug}`, lang: "fr", kind: "competition", dayOffset: withArabic.dayOffset },
      { route: `/en/competitions/${withArabic.slug}`, lang: "en", kind: "competition", dayOffset: withArabic.dayOffset },
      { route: `/ar/competitions/${withArabic.slug}`, lang: "ar", kind: "competition", dayOffset: withArabic.dayOffset },
    ];
  } else {
    selected = eligible.slice(0, 2);
    routes = [
      { route: `/competitions/${eligible[0].slug}`, lang: "fr", kind: "competition", dayOffset: eligible[0].dayOffset },
      { route: `/en/competitions/${eligible[0].slug}`, lang: "en", kind: "competition", dayOffset: eligible[0].dayOffset },
      { route: `/competitions/${eligible[1].slug}`, lang: "fr", kind: "competition", dayOffset: eligible[1].dayOffset },
    ];
  }
  return { mode: "real-feed", reason: null, fixtureFeed: null, routes, selected, eligible };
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
