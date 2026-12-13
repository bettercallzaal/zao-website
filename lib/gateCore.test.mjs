// Run: npm test (node --test with type stripping; no test framework needed).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildSignInMessage, decide, isFresh, toHexUtf8 } from './gateCore.ts'

const ok = (v) => ({ ok: true, value: BigInt(v) })
const fail = { ok: false }
const ONE = BigInt(1)

test('an OG Respect balance alone opens the gate', () => {
  assert.equal(decide(ok(1), ok(0), ONE, ONE), 'holder')
})

test('a ZOR balance alone opens the gate', () => {
  assert.equal(decide(ok(0), ok(3), ONE, ONE), 'holder')
})

test('no balance of either keeps it shut', () => {
  assert.equal(decide(ok(0), ok(0), ONE, ONE), 'not-holder')
})

test('a failed read is never read as zero', () => {
  assert.equal(decide(fail, ok(0), ONE, ONE), 'unknown')
  assert.equal(decide(ok(0), fail, ONE, ONE), 'unknown')
  assert.equal(decide(fail, fail, ONE, ONE), 'unknown')
})

test('one passing read is enough even when the other failed', () => {
  assert.equal(decide(fail, ok(1), ONE, ONE), 'holder')
  assert.equal(decide(ok(5), fail, ONE, ONE), 'holder')
})

test('a raised minimum is respected', () => {
  assert.equal(decide(ok(9), ok(0), BigInt(10), ONE), 'not-holder')
  assert.equal(decide(ok(10), ok(0), BigInt(10), ONE), 'holder')
})

test('freshness: inside the window passes, old, future, or malformed fails', () => {
  const now = Date.parse('2026-12-13T21:00:00.000Z')
  assert.equal(isFresh('2026-12-13T20:55:00.000Z', now, 10), true)
  assert.equal(isFresh('2026-12-13T20:49:59.000Z', now, 10), false)
  assert.equal(isFresh('2026-12-13T21:05:00.000Z', now, 10), false)
  assert.equal(isFresh('yesterday', now, 10), false)
  assert.equal(isFresh('2026-12-13 20:55', now, 10), false)
})

test('the message binds the address (lowercased) and the time', () => {
  const m = buildSignInMessage('0xABCdef0000000000000000000000000000000001', '2026-12-13T21:00:00.000Z')
  assert.match(m, /Address: 0xabcdef0000000000000000000000000000000001$/m)
  assert.match(m, /Issued: 2026-12-13T21:00:00.000Z$/m)
  assert.notEqual(m, buildSignInMessage('0xABCdef0000000000000000000000000000000002', '2026-12-13T21:00:00.000Z'))
})

test('hex encoding is UTF-8', () => {
  assert.equal(toHexUtf8('Hi'), '0x4869')
  assert.equal(toHexUtf8('ö'), '0xc3b6')
})
