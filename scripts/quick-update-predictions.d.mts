export interface ESPNTeamMatchStats {
  corners: number | null
  yellowCards: number | null
  redCards: number | null
  cards: number | null
}

export interface ESPNGoalScorer {
  id: string
  name: string
  goals: number
}

export function empiricalRate(...rates: Array<number | null | undefined>): number | null
export function extractTeamSummaryStats(summary: unknown, teamId: string | number): ESPNTeamMatchStats | null
export function extractGoalScorers(summary: unknown, targetTeamId: string | number): ESPNGoalScorer[]
