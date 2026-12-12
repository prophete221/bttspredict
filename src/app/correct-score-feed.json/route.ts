import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { publicPredictionPayload } from '../../../scripts/public-predictions.mjs'
import { extractCorrectScorePicks } from '@/lib/correctScorePredictions'

export const dynamic = 'force-static'

export function GET() {
  try {
    const predictionsPath = path.join(process.cwd(), 'public', 'predictions.json')
    const payload = publicPredictionPayload(
      JSON.parse(fs.readFileSync(predictionsPath, 'utf8')),
      { retireLegacyAiNumbers: true },
    )
    const picks = extractCorrectScorePicks(payload)
    return NextResponse.json(
      { picks },
      { headers: { 'Cache-Control': 'public, max-age=300, stale-while-revalidate=600' } },
    )
  } catch {
    return NextResponse.json(
      { picks: [] },
      { headers: { 'Cache-Control': 'public, max-age=60' } },
    )
  }
}
