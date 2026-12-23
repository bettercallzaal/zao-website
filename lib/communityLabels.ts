// Labels for the community directory, with no member data in them. Split out of
// communityActivity.ts so the client directory can import them without pulling
// the activity data into the public bundle (token gate, iman-desk #195).

export type Origin = 'wavewarz' | 'festivals' | 'coc' | 'fractal' | 'friends'
export type ActivityGroup = 'now' | 'year' | 'alumni'

export const ORIGINS: { key: Origin; title: string }[] = [
  { key: 'wavewarz', title: 'WaveWarZ' },
  { key: 'festivals', title: 'ZAO Festivals' },
  { key: 'coc', title: 'COC Concertz' },
  { key: 'fractal', title: 'The Fractal' },
  { key: 'friends', title: 'Friends of The ZAO' },
]

export const ACTIVITY_GROUPS: { key: ActivityGroup; title: string; sub: string }[] = [
  { key: 'now', title: 'Active now', sub: 'a battle or a show in the last 90 days' },
  { key: 'year', title: 'Active this year', sub: 'in the last 365 days' },
  { key: 'alumni', title: 'Alumni and the wider family', sub: 'no battles or shows counted this year' },
]
