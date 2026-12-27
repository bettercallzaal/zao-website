'use client'

import { useEffect, useMemo, useState } from 'react'
import { MemberCard } from '@/components/MemberCard'
import type { WebflowMember } from '@/lib/webflowMembers'
import { ACTIVITY_GROUPS, ORIGINS, type ActivityGroup, type Origin } from '@/lib/communityLabels'
import type { DetailMap, MemberDetail, PublicOrigins } from '@/lib/communityDetail'
import { arrange, byRank, isLead } from '@/lib/memberOrder'
import { buildSignInMessage, toHexUtf8 } from '@/lib/gateCore'

// Token gate (iman-desk #195, design by IMan; Zaal, 13 Dec 2026: OG Respect or
// ZOR holders unlock the detail). Anyone sees the member list grouped by where
// people came in, with no counts and no filters. A holder who signs in with a
// wallet gets the activity detail from /api/gate: the counts, the activity and
// role filters, and the Most active order. The detail is never in this bundle.
const STORE_KEY = 'zao-community-detail'

type Eip1193 = { request: (args: { method: string; params?: unknown[] }) => Promise<unknown> }

const NO_DETAIL: MemberDetail = { group: 'alumni', score: 0, line: null }

// Default order is by where people came in (Tom Fellenz, ZAO Festivals chat 12 Nov: keep
// festival performers, WaveWarZ and friends apart; Zaal: "we should default organize by
// this"). A member with more than one door sits under the first one in ORIGINS order.
type Sort = 'origin' | 'active' | 'az'

function Chip({
  on,
  onClick,
  children,
}: {
  on: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className="chip"
    >
      {children}
    </button>
  )
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="frow">
      <span>{label}</span>
      <div>{children}</div>
    </div>
  )
}

const GATE_TEXT: Record<string, string> = {
  'no-wallet': 'No browser wallet found. Open this page in a wallet app or a browser with a wallet extension.',
  'not-holder': 'This wallet holds no OG Respect or ZOR yet. Earn Respect at the weekly Fractal and come back.',
  'chain-read-failed': 'Could not read balances on Optimism just now. Try again in a minute.',
  expired: 'The sign-in took too long. Try again.',
  'signature-mismatch': 'The signature did not match the wallet. Try again.',
}

function GatePanel({ onDetail }: { onDetail: (d: DetailMap) => void }) {
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState<string | null>(null)

  async function signIn() {
    const eth = (window as unknown as { ethereum?: Eip1193 }).ethereum
    if (!eth) {
      setNote(GATE_TEXT['no-wallet'])
      return
    }
    setBusy(true)
    setNote(null)
    try {
      const accounts = (await eth.request({ method: 'eth_requestAccounts' })) as string[]
      const address = accounts[0]
      if (!address) throw new Error('no account')
      const issuedAt = new Date().toISOString()
      const signature = await eth.request({
        method: 'personal_sign',
        params: [toHexUtf8(buildSignInMessage(address, issuedAt)), address],
      })
      const res = await fetch('/api/gate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address, issuedAt, signature }),
      })
      const data = (await res.json()) as { holder?: boolean; detail?: DetailMap; error?: string }
      if (data.holder && data.detail) {
        sessionStorage.setItem(STORE_KEY, JSON.stringify(data.detail))
        onDetail(data.detail)
      } else {
        setNote(GATE_TEXT[data.holder === false ? 'not-holder' : (data.error ?? '')] ?? 'Sign-in failed. Try again.')
      }
    } catch {
      setNote('Sign-in was cancelled or failed. Nothing was sent or spent.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="gate">
      <div>
        <p>
          Members who hold OG Respect or ZOR can sign in with their wallet to see who is most active: WaveWarZ battles,
          shows played, and the activity and role filters. Signing proves you hold the wallet. It costs nothing and
          sends nothing.
        </p>
        {note && <p className="note" role="status">{note}</p>}
      </div>
      <button type="button" onClick={signIn} disabled={busy} className="b">
        {busy ? 'Checking...' : 'Sign in with wallet'}
      </button>
    </div>
  )
}

export function CommunityDirectory({ members, origins }: { members: WebflowMember[]; origins: PublicOrigins }) {
  const [detail, setDetail] = useState<DetailMap | null>(null)

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORE_KEY)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once after mount; sessionStorage does not exist on the server
      if (saved) setDetail(JSON.parse(saved) as DetailMap)
    } catch {
      sessionStorage.removeItem(STORE_KEY)
    }
  }, [])

  if (!detail) return <PublicDirectory members={members} origins={origins} onDetail={setDetail} />
  return (
    <HolderDirectory
      members={members}
      origins={origins}
      detail={detail}
      onSignOut={() => {
        sessionStorage.removeItem(STORE_KEY)
        setDetail(null)
      }}
    />
  )
}

const LEAD_TITLE = 'Leading The ZAO'

function homeOriginOf(origins: PublicOrigins, m: WebflowMember): Origin {
  const mine = origins[m.slug] ?? []
  return ORIGINS.map((o) => o.key).find((k) => mine.includes(k)) ?? 'friends'
}

function PublicDirectory({
  members,
  origins,
  onDetail,
}: {
  members: WebflowMember[]
  origins: PublicOrigins
  onDetail: (d: DetailMap) => void
}) {
  const origin = ORIGINS.map((o) => ({
    key: o.key as string,
    title: o.key === 'festivals' ? 'ZAO Festivals performers' : o.title,
    items: arrange(members.filter((m) => !isLead(m) && homeOriginOf(origins, m) === o.key)),
  }))
  const sections = [{ key: 'lead', title: LEAD_TITLE, items: members.filter(isLead).sort(byRank) }, ...origin].filter((s) => s.items.length > 0)

  return (
    <div className="dir">
      <GatePanel onDetail={onDetail} />
      {sections.map((s) => (
        <div key={s.key}>
          <h3>
            {s.title}
          </h3>
          <div className="tiles">
            {s.items.map((member) => (
              <MemberCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function HolderDirectory({
  members,
  origins,
  detail,
  onSignOut,
}: {
  members: WebflowMember[]
  origins: PublicOrigins
  detail: DetailMap
  onSignOut: () => void
}) {
  const activityFor = (slug: string) => detail[slug] ?? NO_DETAIL
  const [sort, setSort] = useState<Sort>('origin')
  const [role, setRole] = useState<string | null>(null)
  const [group, setGroup] = useState<ActivityGroup | null>(null)
  const [origin, setOrigin] = useState<Origin | null>(null)

  const roles = useMemo(() => {
    const counts = new Map<string, number>()
    for (const m of members) if (m.category) counts.set(m.category, (counts.get(m.category) ?? 0) + 1)
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name)
  }, [members])

  const filtered = useMemo(() => {
    return members.filter((m) => {
      if (role && m.category !== role) return false
      if (group && activityFor(m.slug).group !== group) return false
      if (origin && !(origins[m.slug] ?? []).includes(origin)) return false
      return true
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- activityFor reads only detail
  }, [members, origins, detail, role, group, origin])

  const az = byRank

  const byActivity = (a: WebflowMember, b: WebflowMember) => {
    const d = activityFor(b.slug).score - activityFor(a.slug).score
    return d !== 0 ? d : az(a, b)
  }
  const homeOrigin = (m: WebflowMember): Origin => homeOriginOf(origins, m)

  // Zaal and IMan Afrikah head every order; the rest follow the order that was picked.
  const others = filtered.filter((m) => !isLead(m))
  const ordered: { key: string; title: string; sub?: string; items: WebflowMember[] }[] =
    sort === 'az'
      ? [{ key: 'all', title: 'Everyone else', items: arrange(others) }]
      : sort === 'origin'
      ? ORIGINS.map((o) => ({
          key: o.key,
          title: o.key === 'festivals' ? 'ZAO Festivals performers' : o.title,
          sub: o.key === 'friends' ? 'came in through The ZAO itself' : 'most active first',
          items: others.filter((m) => homeOrigin(m) === o.key).sort(byActivity),
        })).filter((s) => s.items.length > 0)
      : ACTIVITY_GROUPS.map((g) => ({
          key: g.key,
          title: g.title,
          sub: g.sub,
          items: others
            .filter((m) => activityFor(m.slug).group === g.key)
            .sort(byActivity),
        })).filter((s) => s.items.length > 0)
  const sections = [{ key: 'lead', title: LEAD_TITLE, items: filtered.filter(isLead).sort(az) }, ...ordered].filter((s) => s.items.length > 0)

  const anyFilter = role !== null || group !== null || origin !== null

  return (
    <div className="dir">
      <div className="filters">
        <FilterRow label="Order">
          <Chip on={sort === 'origin'} onClick={() => setSort('origin')}>
            Where they came in
          </Chip>
          <Chip on={sort === 'active'} onClick={() => setSort('active')}>
            Most active
          </Chip>
          <Chip on={sort === 'az'} onClick={() => setSort('az')}>
            A to Z
          </Chip>
        </FilterRow>
        <FilterRow label="How active">
          <Chip on={group === null} onClick={() => setGroup(null)}>
            Everyone
          </Chip>
          {ACTIVITY_GROUPS.map((g) => (
            <Chip key={g.key} on={group === g.key} onClick={() => setGroup(group === g.key ? null : g.key)}>
              {g.title}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label="Role">
          <Chip on={role === null} onClick={() => setRole(null)}>
            All roles
          </Chip>
          {roles.map((r) => (
            <Chip key={r} on={role === r} onClick={() => setRole(role === r ? null : r)}>
              {r}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label="Came in from">
          <Chip on={origin === null} onClick={() => setOrigin(null)}>
            Anywhere
          </Chip>
          {ORIGINS.map((o) => (
            <Chip key={o.key} on={origin === o.key} onClick={() => setOrigin(origin === o.key ? null : o.key)}>
              {o.title}
            </Chip>
          ))}
        </FilterRow>
        <p>
          Activity counts WaveWarZ battles and ZAO shows played. Fractal attendance and new releases join the count next.
          {anyFilter ? ` Showing ${filtered.length} of ${members.length}.` : ''}{' '}
          <button type="button" onClick={onSignOut} className="u">
            Sign out
          </button>
        </p>
      </div>

      {filtered.length === 0 && (
        <p>Nobody matches those filters yet. Clear one and try again.</p>
      )}

      {sections.map((s) => (
        <div key={s.key}>
          {s.title && (
            <div className="ghead">
              <h3>
                {s.title}
              </h3>
              <span>
                {s.items.length}
                {s.sub ? `, ${s.sub}` : ''}
              </span>
            </div>
          )}
          <div className="tiles">
            {s.items.map((member) => (
              <MemberCard key={member.slug} member={member} line={activityFor(member.slug).line} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
