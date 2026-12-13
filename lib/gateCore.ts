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
