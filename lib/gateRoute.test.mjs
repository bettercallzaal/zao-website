// Route tests for POST /api/gate (handleGate in gateCore.ts), with real viem signatures.
// Run: npm test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { verifyMessage } from 'viem'
import { generatePrivateKey, privateKeyToAccount } from 'viem/accounts'
import { buildSignInMessage, handleGate, toHexUtf8 } from './gateCore.ts'

const NOW = Date.parse('2026-12-13T21:00:00.000Z')
const ISSUED = '2026-12-13T20:58:00.000Z'
const holder = privateKeyToAccount(generatePrivateKey())
const other = privateKeyToAccount(generatePrivateKey())

const sign = (acct, issuedAt = ISSUED) =>
  acct.signMessage({ message: { raw: toHexUtf8(buildSignInMessage(acct.address, issuedAt)) } })

function deps(over = {}) {
  return {
    now: () => NOW,
    ttlMinutes: 10,
    ogMin: BigInt(1),
    zorMin: BigInt(1),
    // the real check: viem recovers the signer from the signature
    verify: ({ address, message, signature }) => verifyMessage({ address, message, signature }),
    readOg: async () => BigInt(5),
    readZor: async () => BigInt(0),
    detail: () => ({ 'some-member': { group: 'now', score: 3, line: '2 WaveWarZ battles, last 1 Dec' } }),
    ...over,
  }
}

test('a holder with a valid signature gets the detail', async () => {
  const r = await handleGate({ address: holder.address, issuedAt: ISSUED, signature: await sign(holder) }, deps())
  assert.equal(r.status, 200)
  assert.equal(r.body.holder, true)
  assert.ok(r.body.detail)
})

test('a signature made by a different address is refused with 401 and no detail', async () => {
  const sigFromOther = await sign(other)
  const r = await handleGate({ address: holder.address, issuedAt: ISSUED, signature: sigFromOther }, deps())
  assert.equal(r.status, 401)
  assert.equal(r.body.error, 'signature-mismatch')
  assert.equal(r.body.detail, undefined)
})

test('a signature over a different time is refused (the server rebuilds the message)', async () => {
  const sigOtherTime = await sign(holder, '2026-12-13T20:59:00.000Z')
  const r = await handleGate({ address: holder.address, issuedAt: ISSUED, signature: sigOtherTime }, deps())
  assert.equal(r.status, 401)
})

test('an RPC read error gives 503, never a not-holder answer and never the detail', async () => {
  const boom = async () => {
    throw new Error('rpc down')
  }
  const sig = await sign(holder)
  for (const over of [{ readOg: boom, readZor: boom }, { readOg: boom }, { readZor: boom, readOg: async () => BigInt(0) }]) {
    const r = await handleGate({ address: holder.address, issuedAt: ISSUED, signature: sig }, deps(over))
    assert.equal(r.status, 503)
    assert.equal(r.body.detail, undefined)
  }
})

test('a non-holder gets holder:false and no detail', async () => {
  const r = await handleGate(
    { address: holder.address, issuedAt: ISSUED, signature: await sign(holder) },
    deps({ readOg: async () => BigInt(0) }),
  )
  assert.equal(r.status, 200)
  assert.deepEqual(r.body, { holder: false })
})

test('expired, malformed and empty requests are refused before any chain call', async () => {
  let calls = 0
  const spy = deps({
    verify: async () => {
      calls++
      return true
    },
  })
  const old = '2026-12-13T20:40:00.000Z'
  assert.equal((await handleGate({ address: holder.address, issuedAt: old, signature: await sign(holder, old) }, spy)).status, 400)
  assert.equal((await handleGate({ address: '0x123', issuedAt: ISSUED, signature: '0xab' }, spy)).status, 400)
  assert.equal((await handleGate({ address: holder.address, issuedAt: ISSUED, signature: 'nope' }, spy)).status, 400)
  assert.equal((await handleGate(null, spy)).status, 400)
  assert.equal(calls, 0)
})
