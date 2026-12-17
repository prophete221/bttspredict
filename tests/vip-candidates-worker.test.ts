import { createHash, generateKeyPairSync, sign } from 'node:crypto'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { adminCandidateDecision, adminListCandidates, handleCandidateSync, validateCandidate } from '../workers/vip-api/src/vip-candidates.js'

const OIDC_AUDIENCE = 'https://bttspredict.com/vip-candidates'
const WORKFLOW_REF = 'prophete221/bttspredict/.github/workflows/deploy.yml@refs/heads/main'
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 })
const publicJwk = { ...publicKey.export({ format: 'jwk' }), kid: 'vip-test-key', alg: 'RS256', use: 'sig' }

function base64url(value: string | Buffer) {
  return Buffer.from(value).toString('base64url')
}

function token(claimOverrides: Record<string, unknown> = {}) {
  const now = Math.floor(Date.now() / 1000)
  const header = base64url(JSON.stringify({ alg: 'RS256', kid: 'vip-test-key', typ: 'JWT' }))
  const claims = base64url(JSON.stringify({
    iss: 'https://token.actions.githubusercontent.com',
    aud: OIDC_AUDIENCE,
    sub: 'repo:prophete221@88623801/bttspredict@1323126362:ref:refs/heads/main',
    repository: 'prophete221/bttspredict',
    repository_id: '1323126362',
    repository_owner: 'prophete221',
    repository_owner_id: '88623801',
    ref: 'refs/heads/main',
    workflow_ref: WORKFLOW_REF,
    event_name: 'schedule',
    run_id: '1234567890',
    run_attempt: '1',
    iat: now,
    nbf: now - 5,
    exp: now + 300,
    ...claimOverrides,
  }))
  const content = `${header}.${claims}`
  const signature = sign('RSA-SHA256', Buffer.from(content), privateKey)
  return `${content}.${base64url(signature)}`
}

function mockDb(options: {
  runRow?: Record<string, unknown> | null
  state?: Record<string, unknown> | null
  decisionRow?: Record<string, unknown> | null
  latestSync?: Record<string, unknown> | null
  candidateRows?: Record<string, unknown>[]
  runChanges?: number
} = {}) {
  const { runRow = null, state = null, decisionRow = null, latestSync = null, candidateRows = [], runChanges = 1 } = options
  const batches: Array<Array<{ sql: string; values: unknown[] }>> = []
  const runs: Array<{ sql: string; values: unknown[] }> = []
  const db = {
    prepare(sql: string) {
      const statement = { sql, values: [] as unknown[] }
      const prepared = Object.assign(statement, {
        bind(...values: unknown[]) {
          statement.values = values
          return prepared
        },
        first: async () => {
          runs.push(statement)
          if (sql.includes('SELECT run_id, accepted_count')) return runRow
          if (sql.includes('SELECT source_updated_at, generated_at, candidate_count')) return latestSync
          if (sql.includes('SELECT last_generated_at')) return state
          if (sql.includes('SELECT material_hash, candidate_json')) return decisionRow
          return null
        },
        all: async () => ({ results: sql.includes('FROM vip_candidates') ? candidateRows : [] }),
        run: async () => {
          runs.push(statement)
          return { meta: { changes: runChanges } }
        },
      })
      return prepared
    },
    async batch(statements: Array<{ sql: string; values: unknown[] }>) {
      batches.push(statements)
      return statements.map(() => ({ meta: { changes: 1 } }))
    },
  }
  return { DB: db, batches, runs }
}

function syncPayload(candidates: unknown[] = [], overrides: Record<string, unknown> = {}) {
  const now = new Date()
  const stamp = now.toISOString()
  return {
    version: 1,
    generatedAt: stamp,
    sourceUpdatedAt: stamp,
    lastAudit: {
      payloadFresh: true,
      evaluationComplete: true,
      analyzedAt: stamp,
      sourceUpdatedAt: stamp,
      inputRows: candidates.length,
      verifiedGeminiRows: candidates.length,
      eligibleBeforeFreeExclusion: candidates.length,
      excludedAlreadyFree: 0,
      excludedDuplicateKey: 0,
      rejected: {},
    },
    candidates,
    ...overrides,
  }
}

function signedRequest(data: unknown, signedToken = token()) {
  return new Request('https://vip-api.test/internal/vip-candidates/sync', {
    method: 'POST',
    headers: { Authorization: `Bearer ${signedToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

function candidateFixture() {
  const kickoff = new Date(Date.now() + 3 * 60 * 60 * 1000)
  kickoff.setSeconds(0, 0)
  const date = kickoff.toISOString().slice(0, 10)
  const time = kickoff.toISOString().slice(11, 16)
  const identity = [date, 'test-league', 'home-fc', 'away-fc', 'BTTS', 'YES'].join('|')
  const candidateKey = (awaitDigest(identity))
  const stamp = new Date().toISOString()
  return {
    candidateKey,
    matchId: 'fixture-123',
    home: 'Home FC',
    away: 'Away FC',
    league: 'Test League',
    date,
    time,
    matchState: 'SCHEDULED',
    kickoffAt: new Date(`${date}T${time}:00.000Z`).toISOString(),
    sourceMatchStatus: 'STATUS_SCHEDULED',
    sourceStatus: 'STATUS_SCHEDULED',
    fixtureId: '12345',
    leagueSlug: 'eng.1',
    homeTeamId: '100',
    awayTeamId: '200',
    sourceKickoffAt: new Date(`${date}T${time}:00.000Z`).toISOString(),
    market: 'BTTS',
    freeMarket: 'OVER_25',
    freeSelection: 'YES',
    selection: 'YES',
    probability: 0.72,
    confidence: 72,
    aiConfidence: 'high',
    dataQuality: 'HIGH',
    dataSource: 'ESPN_TEAM_SCHEDULE',
    matchCountHome: 8,
    matchCountAway: 8,
    formCountHome: 5,
    formCountAway: 5,
    sourceModel: 'gemini-3.5-flash-lite',
    homeSelectionRate: 0.72,
    awaySelectionRate: 0.72,
    empiricalSelectionRate: 0.72,
    reasons: ['Cohérence des taux observés', 'Échantillon récent suffisant'],
    risks: ['La forme récente peut évoluer'],
    reasonsByLanguage: {
      fr: ['Cohérence des taux observés', 'Échantillon récent suffisant'],
      en: ['Observed rates are consistent', 'Recent sample is sufficient'],
      ar: ['المعدلات المرصودة متسقة', 'العينة الحديثة كافية'],
    },
    risksByLanguage: {
      fr: ['La forme récente peut évoluer'],
      en: ['Recent form may change'],
      ar: ['قد يتغير الأداء الأخير'],
    },
    analyzedAt: stamp,
    status: 'pending_owner_approval',
  }
}

function fallbackCandidateFixture() {
  const base = candidateFixture()
  return {
    ...base,
    matchState: 'STATUS_SCHEDULED', sourceMatchStatus: 'STATUS_SCHEDULED', sourceStatus: 'STATUS_SCHEDULED',
    fixtureId: '12345', leagueSlug: 'eng.1', homeTeamId: '100', awayTeamId: '200', sourceKickoffAt: base.kickoffAt,
    freeMarket: null, freeSelection: null,
    probability: 0.62, confidence: null, aiConfidence: 'not_applicable',
    qualityTier: 'fallback', probabilitySource: 'recent-form-empirical',
    sourceModel: 'empirical-team-form', homeSelectionRate: 0.60, awaySelectionRate: 0.64,
    empiricalSelectionRate: 0.62,
    reasons: ['Taux empirique récent vérifié', 'Forme récente observée'],
    risks: ['Sélection de repli sous le seuil VIP renforcé'],
  }
}

function awaitDigest(identity: string) {
  return createHash('sha256').update(identity).digest('hex')
}

beforeAll(() => {
  vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL) => {
    if (String(input) === 'https://token.actions.githubusercontent.com/.well-known/jwks') {
      return new Response(JSON.stringify({ keys: [publicJwk] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }
    throw new Error('unexpected_external_request')
  }))
})

afterEach(() => {
  vi.clearAllMocks()
})

describe('private VIP candidate Worker service', () => {
  it('accepts a fresh, complete GitHub OIDC run into a mocked D1 batch without contacting Telegram', async () => {
    const { DB, batches } = mockDb()
    const response = await handleCandidateSync(signedRequest(syncPayload([candidateFixture()])), { DB }, new Headers())
    const result = await response.json()

    expect(response.status).toBe(200)
    expect(result).toMatchObject({ ok: true, synced: true, acceptedCount: 1, duplicate: false, publicationMode: 'scheduled' })
    expect(batches).toHaveLength(1)
    expect(batches[0].some(statement => statement.sql.includes('INSERT INTO vip_candidates'))).toBe(true)
    expect(vi.mocked(fetch).mock.calls.every(([input]) => String(input).includes('token.actions.githubusercontent.com'))).toBe(true)
  })

  it('rejects Arabic rationale that contains no Arabic-script text', async () => {
    const candidate = candidateFixture()
    candidate.reasonsByLanguage.ar = ['Observed rate is consistent', 'Recent sample is sufficient']
    await expect(validateCandidate(candidate, Date.now())).rejects.toThrow('candidate_failed_validation')
  })

  it('rejects empirical fallback candidates even when recent-form evidence is complete', async () => {
    await expect(validateCandidate(fallbackCandidateFixture(), Date.now()))
      .rejects.toThrow('candidate_failed_validation')
    const { DB, batches } = mockDb()
    const response = await handleCandidateSync(signedRequest(syncPayload([fallbackCandidateFixture()])), { DB }, new Headers())
    expect(response.status).toBe(422)
    expect(batches).toHaveLength(0)
  })

  it.each([
    ['low', 0.23], ['medium', 0.51], ['high', 0.91],
  ])('accepts genuine Gemini probabilities across confidence tiers (%s, %s)', async (confidence, probability) => {
    const candidate = {
      ...candidateFixture(), probability, confidence: Math.round(probability * 100), aiConfidence: confidence,
      empiricalSelectionRate: 0.44, homeSelectionRate: 0.42, awaySelectionRate: 0.46,
    }
    const validated = await validateCandidate(candidate, Date.now())
    expect(validated.candidate.probability).toBe(probability)
    expect(validated.candidate.aiConfidence).toBe(confidence)
    if (probability < 0.65) expect(validated.candidate.riskLevel).toBe('ÉLEVÉ')
  })

  it.each([0, 1, -0.01, 1.01])('rejects a non-probability model value %s', async probability => {
    const candidate = { ...candidateFixture(), probability, confidence: Math.round(probability * 100) }
    await expect(validateCandidate(candidate, Date.now())).rejects.toThrow('candidate_failed_validation')
  })

  it('rejects missing ESPN fixture or source-status provenance without weakening quality requirements', async () => {
    const candidate = candidateFixture()
    await expect(validateCandidate({ ...candidate, fixtureId: undefined }, Date.now()))
      .rejects.toThrow('invalid_fixture_provenance')
    await expect(validateCandidate({ ...candidate, sourceMatchStatus: undefined, sourceStatus: undefined }, Date.now()))
      .rejects.toThrow('candidate_failed_validation')
    await expect(validateCandidate({ ...candidate, dataQuality: 'MEDIUM' }, Date.now()))
      .rejects.toThrow('candidate_failed_validation')
  })

  it('accepts the opposite selection in the same market but rejects an exact free-feed duplicate', async () => {
    const opposite = { ...candidateFixture(), freeMarket: 'BTTS', freeSelection: 'NO' }
    const acceptedDb = mockDb()
    const acceptedResponse = await handleCandidateSync(signedRequest(syncPayload([opposite])), { DB: acceptedDb.DB }, new Headers())
    expect(acceptedResponse.status).toBe(200)
    expect(acceptedDb.batches).toHaveLength(1)

    const duplicate = { ...candidateFixture(), freeMarket: 'BTTS', freeSelection: 'YES' }
    const duplicateDb = mockDb()
    const duplicateResponse = await handleCandidateSync(signedRequest(syncPayload([duplicate])), { DB: duplicateDb.DB }, new Headers())
    expect(duplicateResponse.status).toBe(422)
    expect(await duplicateResponse.json()).toMatchObject({ ok: false, error: 'candidate_failed_validation' })
    expect(duplicateDb.batches).toHaveLength(0)
  })

  it('rejects an OIDC token from a different repository before any database write', async () => {
    const { DB, batches } = mockDb()
    const response = await handleCandidateSync(
      signedRequest(syncPayload([]), token({ repository: 'someone-else/project' })),
      { DB },
      new Headers(),
    )
    expect(response.status).toBe(403)
    expect(await response.json()).toMatchObject({ ok: false, error: 'machine_identity_not_allowed' })
    expect(batches).toHaveLength(0)
  })

  it.each([
    { sub: 'repo:prophete221/bttspredict:ref:refs/heads/main' },
    { sub: 'repo:prophete221@88623801/bttspredict@999:ref:refs/heads/main' },
    { repository_id: '999' },
    { repository_owner_id: '999' },
    { repository_id: undefined },
    { repository_owner_id: undefined },
    { ref: 'refs/heads/other' },
    { workflow_ref: 'prophete221/bttspredict/.github/workflows/other.yml@refs/heads/main' },
    { aud: 'https://unrelated.example' },
    { event_name: 'pull_request' },
    { sub: 'repo:prophete221@88623801/bttspredict@1323126362:environment:other' },
  ])('rejects a non-authorized immutable identity claim %j before D1', async overrides => {
    const { DB, batches } = mockDb()
    const response = await handleCandidateSync(signedRequest(syncPayload([]), token(overrides)), { DB }, new Headers())
    expect(response.status).toBe(403)
    expect(await response.json()).toMatchObject({ ok: false, error: 'machine_identity_not_allowed' })
    expect(batches).toHaveLength(0)
  })

  it('accepts a main-branch push OIDC token for the full publish workflow', async () => {
    const { DB, batches } = mockDb()
    const response = await handleCandidateSync(
      signedRequest(syncPayload([]), token({ event_name: 'push' })),
      { DB },
      new Headers(),
    )
    expect(response.status).toBe(200)
    expect(await response.json()).toMatchObject({ ok: true, synced: true, syncId: 'github:1234567890:1', publicationMode: 'immediate' })
    expect(batches).toHaveLength(1)
  })

  it('marks a verified manual VIP run for immediate publication after sync', async () => {
    const { DB, batches } = mockDb()
    const response = await handleCandidateSync(
      signedRequest(syncPayload([]), token({ event_name: 'workflow_dispatch' })),
      { DB },
      new Headers(),
    )
    expect(response.status).toBe(200)
    expect(await response.json()).toMatchObject({ ok: true, synced: true, publicationMode: 'immediate' })
    expect(batches).toHaveLength(1)
  })

  it('does not change D1 for incomplete or stale analysis snapshots', async () => {
    const { DB, batches } = mockDb()
    const incomplete = syncPayload([], { lastAudit: { payloadFresh: false, evaluationComplete: false } })
    const incompleteResponse = await handleCandidateSync(signedRequest(incomplete), { DB }, new Headers())
    expect(incompleteResponse.status).toBe(200)
    expect(await incompleteResponse.json()).toMatchObject({ ok: true, synced: false, reason: 'source_incomplete' })

    const staleStamp = new Date(Date.now() - 13 * 60 * 60 * 1000).toISOString()
    const stale = syncPayload([], {
      generatedAt: new Date().toISOString(),
      sourceUpdatedAt: staleStamp,
      lastAudit: { payloadFresh: true, evaluationComplete: true, sourceUpdatedAt: staleStamp },
    })
    const staleResponse = await handleCandidateSync(signedRequest(stale), { DB }, new Headers())
    expect(staleResponse.status).toBe(200)
    expect(await staleResponse.json()).toMatchObject({ ok: true, synced: false, reason: 'stale_source' })
    expect(batches).toHaveLength(0)
  })

  it('reconciles the private historical risk without changing eligibility, database rows or model probability', async () => {
    const old = { ...candidateFixture(), probability: 0.75, confidence: 75,
      qualityTier: 'vip', probabilitySource: 'gemini-estimate', selection: 'NO',
      empiricalSelectionRate: 0.8, homeSelectionRate: 0.8, awaySelectionRate: 0.8,
      riskPolicy: 'risk-v1', riskLevel: 'MODÉRÉ', riskReasons: ['Probabilité modèle : 80 %'] }
    const { DB, batches, runs } = mockDb({ candidateRows: [{
      candidate_key: old.candidateKey, material_hash: 'a'.repeat(64), candidate_json: JSON.stringify(old),
      status: 'ineligible', last_seen_sync_id: 'github:old:1', ineligible_reason: 'not_in_current_eligible_source',
    }], latestSync: { run_id: 'github:new:1', candidate_count: 0, accepted_count: 0,
      source_updated_at: new Date().toISOString(), generated_at: new Date().toISOString(),
      audit_json: JSON.stringify({ inputRows: 30, eligibleBeforeFreeExclusion: 1, excludedAlreadyFree: 1,
        minimumTargetFixtures: 2, maximumSelectedFixtures: 5, selectedDistinctFixtures: 0, shortfall: 2 }) } })
    const response = await adminListCandidates({ DB }, new Headers())
    const result = await response.json()
    expect(result.latestSync).toMatchObject({ acceptedCount: 0, inputRows: 30, eligibleBeforeFreeExclusion: 1,
      excludedAlreadyFree: 1, minimumTargetFixtures: 2, maximumSelectedFixtures: 5,
      selectedDistinctFixtures: 0, shortfall: 2 })
    expect(result.candidates[0]).toMatchObject({ probability: 0.75, status: 'ineligible', isCurrent: false,
      canReview: false, reviewBlockedReason: 'historical_snapshot',
      displayRisk: { level: 'MODÉRÉ', policy: 'risk-v2-model-specific', evidenceStatus: 'reconciled_snapshot_only' } })
    expect(result.candidates[0].displayRisk.reasons.join(' ')).toContain('Probabilité modèle : 75 %')
    expect(result.candidates[0].displayRisk.reasons.join(' ')).not.toContain('Probabilité modèle : 80 %')
    expect(batches).toHaveLength(0)
    expect(runs.every(row => !/\b(INSERT|UPDATE|DELETE)\b/.test(row.sql))).toBe(true)
  })

  it('does not invent ranking, target or distinct-fixture counts for a legacy audit without these fields', async () => {
    const { DB } = mockDb({ latestSync: { candidate_count: 0, accepted_count: 0, audit_json: '{}' } })
    const result = await (await adminListCandidates({ DB }, new Headers())).json()
    expect(result.latestSync).toMatchObject({ inputRows: null, eligibleBeforeFreeExclusion: null,
      minimumTargetFixtures: null, maximumSelectedFixtures: null, rankingPolicy: null,
      selectedDistinctFixtures: null, shortfall: null })
  })

  it('returns a no-eligible-picks notice only from the private admin candidate endpoint', async () => {
    const { DB } = mockDb({
      latestSync: {
        source_updated_at: '2026-11-08T11:00:00.000Z',
        generated_at: '2026-11-08T11:01:00.000Z',
        candidate_count: 0,
        accepted_count: 0,
        audit_json: JSON.stringify({
          ownerOutcome: 'no_eligible_picks_today',
          ownerMessage: 'Aucun pick VIP éligible aujourd’hui; aucun message n’a été envoyé.',
        }),
      },
    })
    const response = await adminListCandidates({ DB }, new Headers())
    const result = await response.json()

    expect(response.status).toBe(200)
    expect(result).toMatchObject({
      ok: true,
      candidates: [],
      publicationEnabled: false,
      latestSync: {
        acceptedCount: 0,
        ownerOutcome: 'no_eligible_picks_today',
        ownerMessage: 'Cette analyse ne contient aucun candidat VIP admissible après exclusions.',
      },
    })
  })

  it('records an authenticated manual approval only in the private database', async () => {
    const hash = 'a'.repeat(64)
    const { DB, runs } = mockDb({
      decisionRow: {
        material_hash: hash,
        candidate_json: '{}',
        status: 'pending_owner_approval',
        kickoff_at: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
        analyzed_at: new Date().toISOString(),
        match_state: 'SCHEDULED',
        last_seen_sync_id: 'github:123:1',
      },
    })
    const response = await adminCandidateDecision('b'.repeat(64), new Request('https://vip-api.test/admin/candidates/x/decision', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ decision: 'approve', materialHash: hash }),
    }), { DB }, new Headers())
    const result = await response.json()

    expect(response.status).toBe(200)
    expect(result).toMatchObject({ ok: true, status: 'approved', published: false, telegramSent: false })
    expect(runs.some(statement => statement.sql.includes('UPDATE vip_candidates'))).toBe(true)
    expect(vi.mocked(fetch).mock.calls.every(([input]) => String(input).includes('token.actions.githubusercontent.com'))).toBe(true)
  })
})
