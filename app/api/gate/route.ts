// POST /api/gate: the token gate for the /community activity detail
// (iman-desk #195, design by IMan). The visitor signs a fixed message with their
// wallet; lib/gateCore.ts handleGate checks the signature, reads their OG Respect
// and ZOR balances on Optimism, and returns the activity detail only to a holder.
// This file only wires in the chain. No key or secret: the RPC is public and
// nothing is written.

import { NextResponse } from 'next/server'
import { createPublicClient, http, parseAbi } from 'viem'
import { optimism } from 'viem/chains'
import { GATE } from '@/lib/gateConfig'
import { handleGate } from '@/lib/gateCore'
import { detailMap } from '@/lib/communityDetail'
import { WEBFLOW_MEMBERS } from '@/lib/webflowMembers'

export const dynamic = 'force-dynamic'

const erc20 = parseAbi(['function balanceOf(address owner) view returns (uint256)'])
const erc1155 = parseAbi(['function balanceOf(address account, uint256 id) view returns (uint256)'])

const client = createPublicClient({ chain: optimism, transport: http(GATE.rpcUrl, { timeout: 8_000 }) })

export async function POST(req: Request) {
  let body: unknown = null
  try {
    body = await req.json()
  } catch {
    body = null
  }
  const r = await handleGate(body, {
    now: () => Date.now(),
    ttlMinutes: GATE.signInTtlMinutes,
    ogMin: GATE.ogRespect.minBalance,
    zorMin: GATE.zor.minBalance,
    // publicClient.verifyMessage also accepts smart-contract wallets (ERC-1271 / 6492) on Optimism.
    verify: (a) => client.verifyMessage(a),
    readOg: (address) =>
      client.readContract({ address: GATE.ogRespect.address, abi: erc20, functionName: 'balanceOf', args: [address] }),
    readZor: (address) =>
      client.readContract({
        address: GATE.zor.address,
        abi: erc1155,
        functionName: 'balanceOf',
        args: [address, GATE.zor.tokenId],
      }),
    detail: () => detailMap(WEBFLOW_MEMBERS.map((m) => m.slug)),
  })
  return NextResponse.json(r.body, { status: r.status, headers: { 'Cache-Control': 'no-store' } })
}
