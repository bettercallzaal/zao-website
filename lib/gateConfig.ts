// Token gate for the activity detail on /community (iman-desk #195, design by
// IMan; Zaal, 13 Dec 2026: "the fractal tokens unlock the thezao.com community
// page detail: OG Respect or ZOR holders").
//
// Every value here is public on chain, so it lives in committed config and not
// in env. The two addresses are copied from ZAO OS's committed config
// (bettercallzaal/ZAOOS community.config.ts, `respect.ogContract` and
// `respect.zorContract`, both on Optimism), the same contracts ZAO OS reads for
// Respect vote weight.
//
// Threshold: any balance opens the gate. OG Respect is an ERC-20 with 18
// decimals, so 1 is the smallest unit (1 wei); ZOR is an ERC-1155 integer
// balance of token id 0. Raise either minimum here to make the gate tighter.

export const GATE = {
  chainId: 10,
  /** Optimism's public RPC. Reads only; no key. */
  rpcUrl: 'https://mainnet.optimism.io',
  ogRespect: {
    address: '0x34cE89baA7E4a4B00E17F7E4C0cb97105C216957' as `0x${string}`,
    /** Smallest balance (in wei) that counts as holding. */
    minBalance: BigInt(1),
  },
  zor: {
    address: '0x9885CCeEf7E8371Bf8d6f2413723D25917E7445c' as `0x${string}`,
    tokenId: BigInt(0),
    minBalance: BigInt(1),
  },
  /** How long a signed sign-in message stays valid. */
  signInTtlMinutes: 10,
} as const
