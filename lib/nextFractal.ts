// The next ZAO Fractal. Two sessions a week: Monday 6pm in New York with Zaal, and Tuesday
// 6pm in Lusaka (CAT) with IMan Afrikah. CAT has no daylight saving, so Tuesday is always
// 16:00 UTC: 11am Eastern in winter, 12pm in summer. A session runs about 90 minutes, so
// until then it counts as "now".

const ZONE = 'America/New_York'
export const SESSIONS = [
  { weekday: 1, day: 'Monday', host: 'Zaal' },
  { weekday: 2, day: 'Tuesday', host: 'IMan Afrikah' },
] as const
export type Session = (typeof SESSIONS)[number]
export const SESSION_MINUTES = 90

// Minutes the zone is ahead of UTC at this instant (New York: -300 in winter, -240 in summer).
function zoneOffsetMinutes(at: Date): number {
  const name = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, timeZoneName: 'shortOffset' })
    .formatToParts(at)
    .find((p) => p.type === 'timeZoneName')?.value ?? 'GMT-5'
  const m = name.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/)
  if (!m) return -300
  const mins = Number(m[2]) * 60 + Number(m[3] ?? 0)
  return m[1] === '-' ? -mins : mins
}

// The New York calendar date (year, month 0-11, day, weekday 0=Sun) at this instant.
function zoneDate(at: Date): { y: number; m: number; d: number; wd: number } {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short' }).formatToParts(at)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { y: Number(get('year')), m: Number(get('month')) - 1, d: Number(get('day')), wd }
}

// An hour in New York on a given New York date, as a real instant.
function hourOn(y: number, m: number, d: number, hour: number): Date {
  const guess = new Date(Date.UTC(y, m, d, hour, 0))
  return new Date(guess.getTime() - zoneOffsetMinutes(guess) * 60_000)
}

function startOn(session: Session, y: number, m: number, d: number): Date {
  return session.weekday === 1 ? hourOn(y, m, d, 18) : new Date(Date.UTC(y, m, d, 16, 0))
}

/** The time of day in New York, for example "6pm" or "12:30pm". */
export function easternTime(at: Date): string {
  return new Intl.DateTimeFormat('en-US', { timeZone: ZONE, hour: 'numeric', minute: '2-digit' })
    .format(at).replace(':00', '').replace(/\s/g, '').toLowerCase()
}

/** The next Fractal session (or the one running now), who hosts it, and whether it is live. */
export function nextFractal(now: Date = new Date()): { start: Date; live: boolean; session: Session } {
  const { y, m, d, wd } = zoneDate(now)
  const [next] = SESSIONS.map((session) => {
    const days = (session.weekday - wd + 7) % 7
    let start = startOn(session, y, m, d + days)
    if (now.getTime() >= start.getTime() + SESSION_MINUTES * 60_000) start = startOn(session, y, m, d + days + 7)
    return { start, session }
  }).sort((a, b) => a.start.getTime() - b.start.getTime())
  return { ...next, live: now.getTime() >= next.start.getTime() }
}

// Meeting numbers, the same anchor fractal.thezao.com uses (site/src/lib/week.ts in
// ZAODEVZ/ZAOfractal): meeting 122 started Monday 2 Nov 2026, 6pm Eastern.
const ANCHOR_NUMBER = 122
const ANCHOR_MS = Date.UTC(2026, 10, 2, 23, 0)
const WEEK_MS = 7 * 24 * 3_600_000
const ROLLOVER_MS = 24 * 3_600_000

/** The meeting number of the Fractal that starts at `start`. Rounding absorbs the DST hour. */
export function fractalNumber(start: Date): number {
  return ANCHOR_NUMBER + Math.round((start.getTime() - ANCHOR_MS) / WEEK_MS)
}

/**
 * The number fractal.thezao.com shows at this instant: the current or upcoming meeting,
 * rolling over Tuesday 23:00 UTC, not when the session ends. Keep in step with week.ts.
 */
export function fractalNumberAt(now: Date): number {
  return Math.max(1, ANCHOR_NUMBER + Math.ceil((now.getTime() - ANCHOR_MS - ROLLOVER_MS) / WEEK_MS))
}
