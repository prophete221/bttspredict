export const DISPLAY_TZ: string
export const FUTURE_DAYS: number
export const FALLBACK_FUTURE_DAYS: number
export const ESPN_SLUGS: Record<string, string>
export function getTodayISO(now?: Date): string
export function buildDateParams(startOffset: number, dayCount: number, baseDate?: Date): string[]
export function shouldExtendPublicHorizon(primaryFixtureCount: number, privateMode?: boolean): boolean
