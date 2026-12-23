// Pure helpers for the /community token gate. No imports, so the tests in
// gateCore.test.mjs run under plain `node --test` with type stripping.

export type BalanceRead = { ok: true; value: bigint } | { ok: false }

export type GateDecision = 'holder' | 'not-holder' | 'unknown'

/** The exact text a visitor signs. The server rebuilds it, so it cannot be swapped. */
export function buildSignInMessage(address: string, issuedAt: string): string {
  return [
    'Sign in to see the activity detail on thezao.com/community.',
    'This only proves you hold this wallet. It costs nothing and sends nothing.',
    `Address: ${address.toLowerCase()}`,
    `Issued: ${issuedAt}`,
  ].join('\n')
}

/** True when issuedAt is a real ISO time, not in the future (1 minute of clock skew allowed) and not older than ttl. */
export function isFresh(issuedAt: string, nowMs: number, ttlMinutes: number): boolean {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$/.test(issuedAt)) return false
  const t = Date.parse(issuedAt)
  if (Number.isNaN(t)) return false
  if (t - nowMs > 60_000) return false
  return nowMs - t <= ttlMinutes * 60_000
}

/**
 * Holder when EITHER balance meets its minimum. A failed read never counts as a
 * zero: if one read failed and the other did not open the gate, the answer is
 * 'unknown' and the visitor is asked to try again, not told they hold nothing.
 */
export function decide(og: BalanceRead, zor: BalanceRead, ogMin: bigint, zorMin: bigint): GateDecision {
  if (og.ok && og.value >= ogMin) return 'holder'
  if (zor.ok && zor.value >= zorMin) return 'holder'
  if (!og.ok || !zor.ok) return 'unknown'
  return 'not-holder'
}

/** UTF-8 text as 0x hex, the form personal_sign takes in every wallet. */
export function toHexUtf8(text: string): `0x${string}` {
  let out = '0x'
  for (const b of new TextEncoder().encode(text)) out += b.toString(16).padStart(2, '0')
  return out as `0x${string}`
}

const ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/
const HEX_RE = /^0x[0-9a-fA-F]+$/

/** Everything the gate needs from the outside world, injected so the route can be tested without a chain. */
export type GateDeps = {
  now: () => number
  ttlMinutes: number
  ogMin: bigint
  zorMin: bigint
  verify: (args: { address: `0x${string}`; message: string; signature: `0x${string}` }) => Promise<boolean>
  readOg: (address: `0x${string}`) => Promise<bigint>
  readZor: (address: `0x${string}`) => Promise<bigint>
  detail: () => unknown
}

export type GateResult = { status: number; body: Record<string, unknown> }

async function settle(p: () => Promise<bigint>): Promise<BalanceRead> {
  try {
    return { ok: true, value: await p() }
  } catch {
    return { ok: false }
  }
}

/** POST /api/gate, as a pure function of the request body and its dependencies. */
export async function handleGate(body: unknown, deps: GateDeps): Promise<GateResult> {
  const { address, issuedAt, signature } = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>
  if (typeof address !== 'string' || !ADDRESS_RE.test(address)) return { status: 400, body: { error: 'bad-address' } }
  if (typeof signature !== 'string' || !HEX_RE.test(signature)) return { status: 400, body: { error: 'bad-signature' } }
  if (typeof issuedAt !== 'string' || !isFresh(issuedAt, deps.now(), deps.ttlMinutes)) {
    return { status: 400, body: { error: 'expired' } }
  }
  const addr = address as `0x${string}`
  let valid = false
  try {
    valid = await deps.verify({ address: addr, message: buildSignInMessage(addr, issuedAt), signature: signature as `0x${string}` })
  } catch {
    valid = false
  }
  if (!valid) return { status: 401, body: { error: 'signature-mismatch' } }

  const [og, zor] = await Promise.all([settle(() => deps.readOg(addr)), settle(() => deps.readZor(addr))])
  const decision = decide(og, zor, deps.ogMin, deps.zorMin)
  if (decision === 'unknown') return { status: 503, body: { error: 'chain-read-failed' } }
  if (decision === 'not-holder') return { status: 200, body: { holder: false } }
  return { status: 200, body: { holder: true, detail: deps.detail() } }
}
