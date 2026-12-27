// The order of every member listing (IMan, 2026-12-26): Zaal, then IMan Afrikah. After them
// Hurric4n3Ike, then N3M3SIS, then A to Z, with 7ROO7H in seventh place.
export const LEADS: { slug: string; role: string }[] = [
  { slug: 'bettercallzaal', role: 'Founder of The ZAO' },
  { slug: 'iman-afrikah', role: 'Leads all of ZAO CreatorZ' },
]

const FIRST = [...LEADS.map((l) => l.slug), 'hurric4n3ike', 'n3m3sis']
const SEVENTH = '7roo7h'

const place = (slug: string) => {
  const i = FIRST.indexOf(slug)
  return i < 0 ? FIRST.length : i
}

// Some names are set in styled letters (𝙓𝙏𝙞𝙣𝙘𝙏, FΞLLΞNZ). Read them as plain ones to sort them.
const plain = (name: string) => name.normalize('NFKD').replace(/Ξ/g, 'E').replace(/^The /, '')

type Named = { slug: string; name: string }

export const isLead = (m: { slug: string }) => LEADS.some((l) => l.slug === m.slug)

export const byRank = (a: Named, b: Named) =>
  place(a.slug) - place(b.slug) || plain(a.name).localeCompare(plain(b.name), 'en', { sensitivity: 'base' })

/** A list in the order above. Seventh place is counted after the two leads. */
export function arrange<T extends Named>(list: T[]): T[] {
  const sorted = [...list].sort(byRank)
  const at = sorted.findIndex((m) => m.slug === SEVENTH)
  if (at < 0) return sorted
  const [seventh] = sorted.splice(at, 1)
  sorted.splice(sorted.filter(isLead).length + 6, 0, seventh)
  return sorted
}
