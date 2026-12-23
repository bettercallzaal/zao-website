// The next ZAO Fractal: every Monday at 6pm Eastern (America/New_York, so daylight saving
// is handled). A session runs about 90 minutes, so until then it counts as "now".

const ZONE = 'America/New_York'
export const FRACTAL_HOUR = 18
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

// 6pm New York on a given New York date, as a real instant.
function sixPmOn(y: number, m: number, d: number): Date {
  const guess = new Date(Date.UTC(y, m, d, FRACTAL_HOUR, 0))
  return new Date(guess.getTime() - zoneOffsetMinutes(guess) * 60_000)
}

/** The start of the next Fractal (or the one running now), and whether it is live. */
export function nextFractal(now: Date = new Date()): { start: Date; live: boolean } {
  const { y, m, d, wd } = zoneDate(now)
  const daysToMonday = (1 - wd + 7) % 7
  let start = sixPmOn(y, m, d + daysToMonday)
  if (now.getTime() >= start.getTime() + SESSION_MINUTES * 60_000) start = sixPmOn(y, m, d + daysToMonday + 7)
  return { start, live: now.getTime() >= start.getTime() }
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
