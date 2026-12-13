// POST /api/gate: the token gate for the /community activity detail
// (iman-desk #195, design by IMan). The visitor signs a fixed message with their
// wallet; this route checks the signature, reads their OG Respect and ZOR
// balances on Optimism, and returns the activity detail only to a holder.
// No key or secret is involved: the RPC is public and nothing is written.

import { NextResponse } from 'next/server'
import { createPublicClient, http, isAddress, isHex, parseAbi } from 'viem'
import { optimism } from 'viem/chains'
import { GATE } from '@/lib/gateConfig'
import { buildSignInMessage, decide, isFresh, type BalanceRead } from '@/lib/gateCore'
import { detailMap } from '@/lib/communityDetail'
import { WEBFLOW_MEMBERS } from '@/lib/webflowMembers'

export const dynamic = 'force-dynamic'

const erc20 = parseAbi(['function balanceOf(address owner) view returns (uint256)'])
const erc1155 = parseAbi(['function balanceOf(address account, uint256 id) view returns (uint256)'])

const client = createPublicClient({ chain: optimism, transport: http(GATE.rpcUrl, { timeout: 8_000 }) })

const noStore = { 'Cache-Control': 'no-store' }
const reply = (body: object, status = 200) => NextResponse.json(body, { status, headers: noStore })

async function read(p: Promise<bigint>): Promise<BalanceRead> {
  try {
    return { ok: true, value: await p }
  } catch {
    return { ok: false }
  }
}

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return reply({ error: 'bad-request' }, 400)
  }
  const { address, issuedAt, signature } = (body ?? {}) as Record<string, unknown>
  if (typeof address !== 'string' || !isAddress(address)) return reply({ error: 'bad-address' }, 400)
  if (typeof signature !== 'string' || !isHex(signature)) return reply({ error: 'bad-signature' }, 400)
  if (typeof issuedAt !== 'string' || !isFresh(issuedAt, Date.now(), GATE.signInTtlMinutes)) {
    return reply({ error: 'expired' }, 400)
  }

  let valid = false
  try {
    // publicClient.verifyMessage also accepts smart-contract wallets (ERC-1271 / 6492) on Optimism.
    valid = await client.verifyMessage({ address, message: buildSignInMessage(address, issuedAt), signature })
  } catch {
    valid = false
  }
  if (!valid) return reply({ error: 'signature-mismatch' }, 401)

  const [og, zor] = await Promise.all([
    read(client.readContract({ address: GATE.ogRespect.address, abi: erc20, functionName: 'balanceOf', args: [address] })),
    read(
      client.readContract({
        address: GATE.zor.address,
        abi: erc1155,
        functionName: 'balanceOf',
        args: [address, GATE.zor.tokenId],
      }),
    ),
  ])

  const decision = decide(og, zor, GATE.ogRespect.minBalance, GATE.zor.minBalance)
  if (decision === 'unknown') return reply({ error: 'chain-read-failed' }, 503)
  if (decision === 'not-holder') return reply({ holder: false })
  return reply({ holder: true, detail: detailMap(WEBFLOW_MEMBERS.map((m) => m.slug)) })
}
