// Each project's own logo, taken from its own site or repo (2026-12-26). A project that has no
// logo of its own yet (Zuke, Zocial, ZAO OS) shows The ZAO's own, and zlank's own icon is ZABAL's Z.
// The Fractal, the Newsletter and DJ ZAO wear the logos approved for Sparkz (2026-12-27).
const LOGOS: Record<string, string> = {
  'the fractal': 'fractal', zocial: 'zocial', fishbowlz: 'fishbowlz', 'the zao co-works': 'coworks', zlank: 'zlank',
  zabal: 'zabal', sparkz: 'sparkz', 'the zao newsletter': 'newsletter', newsletter: 'newsletter', bettercallzaal: 'bettercallzaal',
  'zao os': 'zao-os', 'zabal gamez': 'zabal-gamez', wavewarz: 'wavewarz', 'wavewarz intelligence': 'wavewarz',
  'dj zao': 'dj-zao', snapback: 'snapback', zoostr: 'zoostr',
  'coc concertz': 'coc', zaostock: 'zaostock',
}

export const logoFor = (name: string): string | null => {
  const file = LOGOS[name.toLowerCase()]
  return file ? `/logos/${file}.webp` : null
}
