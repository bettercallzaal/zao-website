// Server-side shapes for the gated /community directory. Only this file and the
// pages and routes that render on the server import communityActivity; the
// client directory gets plain data from here, so the activity detail is not in
// the public bundle (iman-desk #195).

import { activityFor, activityGroup, activityLine } from './communityActivity'
import type { ActivityGroup, Origin } from './communityLabels'

/** What anyone sees: where each member came in. No counts. */
export type PublicOrigins = Record<string, Origin[]>

/** What a holder sees, per member slug. */
export type MemberDetail = { group: ActivityGroup; score: number; line: string | null }
export type DetailMap = Record<string, MemberDetail>

export function publicOrigins(slugs: string[]): PublicOrigins {
  const out: PublicOrigins = {}
  for (const slug of slugs) out[slug] = activityFor(slug).origins
  return out
}

export function detailMap(slugs: string[]): DetailMap {
  const out: DetailMap = {}
  for (const slug of slugs) {
    const a = activityFor(slug)
    out[slug] = { group: activityGroup(a), score: a.score, line: activityLine(a) }
  }
  return out
}
