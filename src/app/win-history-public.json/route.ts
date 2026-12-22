import { NextResponse } from 'next/server'
import { getWinHistory } from '../historique/getWinHistory'

export const dynamic = 'force-static'

// Flux public lu par les pages client. Même projection que
// /win-history.json, mais publié avec les shells code-only : le fichier
// historique source n'est jamais réécrit ni republié par ce lot.


export function GET() {
  const history = getWinHistory()
  if (!history || history.geminiOnly !== true) {
    return NextResponse.json(
      { status: 'unavailable', geminiOnly: false, history: [], stats: {} },
      { status: 503 },
    )
  }
  return NextResponse.json(history, {
    headers: { 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=1800' },
  })
}
