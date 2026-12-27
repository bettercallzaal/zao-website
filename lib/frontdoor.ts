// The front door: every ZAO brand with a live website, and one live signal for the brands
// that publish one. Zaal, 2026-10-28: "have all our zao brands on the front page when u walk
// in so u can click and just go to their websites".
//
// Names are canon (the brand glossary). Every href was fetched on 2026-10-28 and answered 200.
// Sparkz is back on: its ICM box says it is live at trysparkz.com (reopened November 2026),
// and Zaal asked on 2026-12-04 to list it as live (trysparkz.com answered 200 that day).
// The five Build cards ZABAL Gamez, ZAO OS, ZAOlingo, channelz and ZAO Video Editor moved to
// zabal.thezao.com on 2026-11-29 (ORD-983, ORD-989); the one Build card left here points there.
//
// Zocial added 2026-12-26 (IMan). Address from the ZAODEVZ/zocial README, answered 200 that day.
// DJ ZAO, SnapBack and Zoostr added 2026-12-27 (IMan), and The Fractal opens its own site; all answered 200.
//
// A signal that cannot be read is simply absent, never a guess: the door still opens.

import { parseIcs, splitEventsByTime } from '@/lib/api/ics-parser'
import { getEditions } from '@/lib/paragraphFeed'

export type Door = {
  name: string
  what: string
  href: string
  /** The address people see on the door, so they know where they are going. */
  domain: string
  group: 'Music' | 'Gather' | 'Build' | 'Read'
  /** Which live reading belongs on this door, if any. */
  pulse?: 'wavewarz' | 'fractal' | 'newsletter'
}

export const DOORS: Door[] = [
  { name: 'WaveWarZ', what: 'Live-traded music battles. Artists earn on every trade.', href: 'https://wavewarz.com', domain: 'wavewarz.com', group: 'Music', pulse: 'wavewarz' },
  { name: 'COC Concertz', what: 'A recurring metaverse concert series.', href: 'https://cocconcertz.com', domain: 'cocconcertz.com', group: 'Music' },
  { name: 'ZAOstock', what: 'A free music festival in Ellsworth, Maine. Held October 3, 2026. Next: Fall 2027, place to be announced.', href: 'https://zaostock.com', domain: 'zaostock.com', group: 'Music' },
  { name: 'The Fractal', what: 'Weekly rooms where members rank each other’s work and earn Respect.', href: 'https://fractal.thezao.com', domain: 'fractal.thezao.com', group: 'Gather', pulse: 'fractal' },
  { name: 'Zuke', what: 'Live audio rooms for the community.', href: 'https://zuke.thezao.com', domain: 'zuke.thezao.com', group: 'Gather' },
  { name: 'Zocial', what: 'Short posts written on Base, signed from your own wallet.', href: 'https://zaodevz.github.io/zocial/', domain: 'zaodevz.github.io/zocial', group: 'Gather' },
  { name: 'FISHBOWLZ', what: 'Ended May 4, 2026.', href: 'https://fishbowlz.com', domain: 'fishbowlz.com', group: 'Gather' },
  { name: 'The ZAO Co-Works', what: 'The coworking side of The ZAO.', href: 'https://thezao.xyz', domain: 'thezao.xyz', group: 'Gather' },
  { name: 'zlank', what: 'Build Farcaster Snaps with no code.', href: 'https://zlank.vercel.app', domain: 'zlank.vercel.app', group: 'Build' },
  { name: 'ZABAL', what: "ZABAL Gamez Season 1 recap and Season 2 updates.", href: 'https://zabal.thezao.com', domain: 'zabal.thezao.com', group: 'Build' },
  { name: 'Sparkz', what: 'Sparkz is where The ZAO builds in public: every project has a home, and everyone who helps, person or agent, gets seen and credited.', href: 'https://trysparkz.com', domain: 'trysparkz.com', group: 'Build' },
  { name: 'DJ ZAO', what: 'The DJ that only plays ZAO artists. Or mix it yourself on two decks.', href: 'https://dj.thezao.com', domain: 'dj.thezao.com', group: 'Music' },
  { name: 'SnapBack', what: 'Put your logo on the hat and mint it on Base.', href: 'https://snapback.thezao.com', domain: 'snapback.thezao.com', group: 'Build' },
  { name: 'Zoostr', what: 'Switch it on once and it likes Farcaster posts that mention The ZAO. Runs on Boostr.', href: 'https://trysparkz.com/c/zoostr', domain: 'trysparkz.com/c/zoostr', group: 'Build' },
  { name: 'The ZAO Newsletter', what: 'The daily build log, on Paragraph.', href: 'https://paragraph.com/@thezao', domain: 'paragraph.com/@thezao', group: 'Read', pulse: 'newsletter' },
  { name: 'BetterCallZaal', what: 'Zaal Panthaki, the founder, building in public.', href: 'https://bettercallzaal.com', domain: 'bettercallzaal.com', group: 'Read' },
]

export type Pulse = { text: string; live: boolean }
export type Pulses = Partial<Record<NonNullable<Door['pulse']>, Pulse>>

const TZ = 'America/New_York'
const when = (iso: string) =>
  new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(iso))

async function get(url: string, init?: RequestInit) {
  const res = await fetch(url, { ...init, next: { revalidate: 600 } })
  if (!res.ok) throw new Error(String(res.status))
  return res
}

async function wavewarz(): Promise<Pulse | undefined> {
  try {
    const d = (await (await get('https://wavewarz.info/api/public/stats')).json()) as {
      liveBattle?: { artist1?: { name?: string }; artist2?: { name?: string } } | null
      battles?: { total?: unknown }
    }
    const a = d.liveBattle?.artist1?.name?.trim()
    const b = d.liveBattle?.artist2?.name?.trim()
    if (a && b) return { text: `Battle on now: ${a} v ${b}`, live: true }
    const total = d.battles?.total
    if (typeof total === 'number') return { text: `${total.toLocaleString('en-US')} battles so far`, live: false }
  } catch {}
  return undefined
}

async function fractal(): Promise<Pulse | undefined> {
  try {
    const ics = await (await get('https://api.lu.ma/ics/get?entity=calendar&id=cal-jPH4al7AMlXzdNN')).text()
    const next = splitEventsByTime(parseIcs(ics)).upcoming.find((e) => /fractal/i.test(e.title))
    if (!next) return undefined
    const n = next.title.match(/#\s*(\d+)/)?.[1]
    // Lit when the room opens within the next two hours.
    const soon = Date.parse(next.start) - Date.now() < 2 * 3600 * 1000
    return { text: `${n ? `Fractal #${n}` : 'Next fractal'}: ${when(next.start)} ET`, live: soon }
  } catch {}
  return undefined
}

async function newsletter(): Promise<Pulse | undefined> {
  const latest = (await getEditions())?.[0]
  return latest ? { text: `Latest: ${latest.title}`, live: false } : undefined
}

export async function getPulses(): Promise<Pulses> {
  const [w, f, n] = await Promise.all([wavewarz(), fractal(), newsletter()])
  return { wavewarz: w, fractal: f, newsletter: n }
}
