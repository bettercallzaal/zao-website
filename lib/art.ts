// The artist cut-outs and colours used across the site. Every cut-out in /public/art is lifted
// from the member's own photo in /public/members. Lines are from the artists' own bios in
// lib/webflowMembers.ts. w and h are the picture's size, x is where the face sits across it.

export type Cut = { w: number; h: number; x: number }

export const CUTS: Record<string, Cut> = {
  attabotty: { w: 700, h: 900, x: 0.4 },
  nessytherilla: { w: 482, h: 962, x: 0.33 },
  'brook-x-koda': { w: 958, h: 928, x: 0.44 },
  clejan: { w: 684, h: 886, x: 0.34 },
  losi: { w: 798, h: 900, x: 0.47 },
  'jango-uu': { w: 664, h: 916, x: 0.66 },
  izmpande: { w: 956, h: 976, x: 0.5 },
  'songs-of-eden': { w: 958, h: 870, x: 0.38 },
  'cristal-maze': { w: 526, h: 976, x: 0.47 },
  'timi-wale-lomo': { w: 804, h: 902, x: 0.42 },
  goldilox: { w: 842, h: 894, x: 0.69 },
  'grl-krash': { w: 918, h: 738, x: 0.54 },
  'the-gx-universe': { w: 920, h: 974, x: 0.49 },
}

export const cutSrc = (slug: string) => `/art/c-${slug}.webp`

export type LineUp = { slug: string; name: string; place: string; line: string; c: string; d: string }

export const LINE: LineUp[] = [
  { slug: 'attabotty', name: 'AttaBotty', place: 'Jacksonville, Florida', line: 'Composer, multi-instrumentalist and audiovisual storyteller.', c: '#e06a1a', d: '#3d1604' },
  { slug: 'nessytherilla', name: 'NessytheRilla', place: 'Detroit', line: 'Has opened for Doja Cat, Chief Keef and Young Jeezy.', c: '#0f7d56', d: '#04251b' },
  { slug: 'clejan', name: 'Clejan', place: 'Atlanta', line: 'Trap violin. More than 10 million streams across 70 original songs.', c: '#e2533c', d: '#3a0d10' },
  { slug: 'brook-x-koda', name: 'Brook X Koda', place: 'Chicago to Miami', line: 'Twin sisters on pop, hip-hop, alternative and R&B.', c: '#e8a800', d: '#3f2500' },
  { slug: 'jango-uu', name: 'Jango UU', place: 'New York City', line: 'Hip-hop and alternative R&B to house and electronic pop.', c: '#4c79ff', d: '#0a1450' },
  { slug: 'cristal-maze', name: 'Cristal Maze', place: 'Brooklyn', line: 'Pop rapper, songwriter and producer.', c: '#d31f6b', d: '#3a0626' },
  { slug: 'timi-wale-lomo', name: 'Timi Wale Lomo', place: 'Kaduna, Nigeria', line: 'Producer, songwriter and performer.', c: '#f0701f', d: '#451404' },
  { slug: 'losi', name: 'Losi', place: 'Cali, Colombia', line: 'Singer-songwriter. The songs are an autobiography.', c: '#8a47e6', d: '#200a47' },
  { slug: 'songs-of-eden', name: 'Songs of Eden', place: 'Sweden', line: 'Multi-platinum producer and pianist.', c: '#0f98a3', d: '#04282f' },
  { slug: 'izmpande', name: 'IzMpande', place: 'South Africa to New York', line: 'A soulful emcee, born in exile to freedom fighters.', c: '#b9792f', d: '#33190a' },
  { slug: 'goldilox', name: 'Goldilox', place: 'New York, by way of Asturias', line: 'Reggaeton and hip-hop. Featured on NPR’s Alt.Latino.', c: '#c4223a', d: '#3a0611' },
]

/** Every member keeps one colour everywhere: their line-up colour, or one picked from the name. */
export function groundFor(slug: string): { c: string; d: string } {
  const own = LINE.find((l) => l.slug === slug)
  if (own) return own
  let n = 0
  for (const ch of slug) n = (n * 31 + ch.charCodeAt(0)) % 997
  // AttaBotty joined the line-up later. Skipping him here keeps everyone else's colour as it was.
  const rest = LINE.slice(1)
  return rest[n % rest.length]
}
