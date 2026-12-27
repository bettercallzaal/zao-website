// "Built by the community" on the home page: six newer projects shown big, then the rest.
// IMan, 2026-12-27: "we have newer and better projects we need to highlight there too".
//
// Who made each one, checked 2026-12-27: SONGCHAINN and WaveWarZ Africa are IMan Afrikah's (founder,
// and co-founder and dev, see lib/webflowMembers.ts). They are made by a member and are not ZAO
// products, so they are not in DOORS and are described in their own words. SnapBack, DJ ZAO, Zoostr
// and Sparkz come from The ZAO's own repos. Zoostr runs on Boostr, which is cashlessman.eth's.
//
// Every address answered 200 that day. A live number that cannot be read is left out, never guessed.
import { ECOSYSTEM } from './constants'
import { DOORS, type Pulses } from './frontdoor'

export type Song = { title: string; artist: string }

async function read(url: string): Promise<unknown> {
  try {
    const res = await fetch(url, { next: { revalidate: 600 }, signal: AbortSignal.timeout(6000) })
    return res.ok ? await res.json() : null
  } catch {
    return null
  }
}

/** The three songs most played on SONGCHAINN in the last seven days. */
export async function getTopSongs(): Promise<Song[]> {
  const feed = (await read('https://www.songchainn.com/feed/signal.json')) as { top10?: unknown } | null
  const rows = Array.isArray(feed?.top10) ? (feed.top10 as { title?: unknown; artist?: unknown }[]) : []
  return rows.flatMap((r) => (typeof r?.title === 'string' && typeof r.artist === 'string' ? [{ title: r.title, artist: r.artist }] : [])).slice(0, 3)
}

/** Likes given through Zoostr so far, counted by Boostr. */
export async function getZoostrLikes(): Promise<number | null> {
  const body = (await read('https://boostr.sahban.dev/api/zabal/stats')) as { success?: unknown; stats?: { totalLikesGenerated?: unknown } } | null
  const n = body?.success === true ? body.stats?.totalLikesGenerated : null
  return typeof n === 'number' && n > 0 ? n : null
}

const BIG = ['SONGCHAINN', 'SnapBack', 'DJ ZAO', 'Zoostr', 'WaveWarZ Africa', 'Sparkz']
// These lead "Where the music plays" higher up the same page.
const ABOVE = ['WaveWarZ', 'COC Concertz', 'ZAOstock']
// zlank's own icon is the same red Z as ZABAL's, so those two are kept apart.
const ORDER = ['Zocial', 'The Fractal', 'zlank', 'Zuke', 'ZABAL Gamez', 'The ZAO Newsletter', 'ZAO OS', 'The ZAO Co-Works', 'ZABAL', 'BetterCallZaal']
const place = (name: string) => (ORDER.includes(name) ? ORDER.indexOf(name) : ORDER.length)

/** Everything else that is running. A project that has ended stays on /projects. */
export function otherBuilds(pulses: Pulses) {
  const doors = DOORS.map((d) => ({ name: d.name, what: d.what, href: d.href, signal: d.pulse && pulses[d.pulse]?.text }))
  const more = ECOSYSTEM.filter((p) => !DOORS.some((d) => d.name === p.name)).map((p) => ({ name: p.name, what: p.blurb, href: p.href, signal: undefined }))
  return [...doors, ...more]
    .filter((p) => !BIG.includes(p.name) && !ABOVE.includes(p.name) && !p.what.startsWith('Ended'))
    .sort((a, b) => place(a.name) - place(b.name))
}
