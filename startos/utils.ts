import { T, utils } from '@start9labs/start-sdk'
import { totalmem } from 'os'
import { controlHostId, restPort } from 'lnd-startos/startos/interfaces'
import {
  rpcHostId as knotsRpcHostId,
  rpcPort as knotsRpcPort,
} from 'knots-blake2b-startos/startos/utils'
import { sdk } from './sdk'

/**
 * A `.const` read of mempool-config.json, which an action may be writing at
 * that moment. A parse failure is read again shortly; anything else is thrown.
 */
export async function settled<A>(read: () => Promise<A>): Promise<A> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await read()
    } catch (e) {
      if ((e as Error)?.name !== 'SyntaxError' || attempt >= 20) throw e
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
  }
}

export const randomPassword = {
  charset: 'a-z,A-Z,1-9',
  len: 22,
}

export function getDbPassword(): string {
  return utils.getDefaultString(randomPassword)
}

export const uiPort = 8080
export const mainHostId = 'main'
export const apiPort = 8999
export const nodesMapPort = 3110
export const btcMountpoint = '/mnt/bitcoind'
export const lndMountpoint = '/mnt/lnd'

/**
 * The nodes this explorer can read, both Knots on the BLAKE2b chain: Bitcoin
 * Knots under the standard `bitcoind` id (Horizon's package, also on
 * mempool.guide and registry.kilombino.com; the default for installs from
 * 3.3.3:1 on) or Paul's Knots (BLAKE2b) Companion (`knots-blake2b`, the default
 * before 3.3.3:1, which that version's migration writes down for installs that
 * never chose). Each keeps its RPC cookie at the root of its `main` volume.
 */
export const nodeIds = ['knots-blake2b', 'bitcoind'] as const
export type NodeId = (typeof nodeIds)[number]
export const defaultNodeId: NodeId = 'bitcoind'
/** The RPC host and port each node binds; read on the LXC bridge. */
export const nodeRpc: Record<NodeId, { hostId: string; port: number }> = {
  'knots-blake2b': { hostId: knotsRpcHostId, port: knotsRpcPort },
  // horizon-btc/knots-startos startos/utils.ts: rpcHostId 'rpc', rpcPort 8332
  // (with pruning on, a proxy answers there in front of bitcoind).
  bitcoind: { hostId: 'rpc', port: 8332 },
}
/**
 * The Lightning nodes the Lightning tab can read: Paul's Lightning Fork, and
 * Kilombino's Lightning XBT, which is Lightning Fork under its own package id.
 * Both are LND on the BLAKE2b chain, with LND's API and volume layout.
 */
export const lightningIds = ['lightning-fork', 'lightning-xbt'] as const
export type LightningId = (typeof lightningIds)[number]
/**
 * The Electrum servers for address lookups: Fulcrum's BLAKE2b flavor
 * (privkeyio/fulcrum-startos, `fulcrum` #blake; the default from 3.3.3:1 on) or
 * Paul's Electrs Pruned (the default before 3.3.3:1, written down by that
 * version's migration for installs that never chose). Both serve plaintext
 * Electrum on 50001 over the bridge.
 */
export const indexerIds = ['electrs-pruned', 'fulcrum'] as const
export type IndexerId = (typeof indexerIds)[number]
export const defaultIndexerId: IndexerId = 'fulcrum'
export const indexerElectrum: Record<
  IndexerId,
  { hostId: string; port: number }
> = {
  'electrs-pruned': { hostId: 'electrum', port: 50001 },
  // privkeyio/fulcrum-startos startos/interfaces.ts: host 'main', 50001 plain.
  fulcrum: { hostId: 'main', port: 50001 },
}

export const lndCertPath = `${lndMountpoint}/tls.cert`
export const lndMacaroonPath = `${lndMountpoint}/data/chain/bitcoin/mainnet/readonly.macaroon`

// The node's RPC cookie. Both nodes run mainnet here and keep it at the root of
// their `main` volume (Horizon's Knots: -rpccookiefile=/root/.bitcoin/.cookie,
// that volume mounted at /root/.bitcoin).
export const cookiePath = `${btcMountpoint}/.cookie`

/** A bridge address is always `<ipv4>:<port>`; split it into a HOST/PORT pair. */
export const hostPort = (addr: string) => {
  const i = addr.lastIndexOf(':')
  return { HOST: addr.slice(0, i), PORT: Number(addr.slice(i + 1)) }
}

// Our fork's mining-pool list, which tags the BLAKE2b chain's miners. Read from
// GitHub and checked hourly, as on mempool.kilombino.com.
export const poolsJsonUrl =
  'https://raw.githubusercontent.com/Kilombino/mempool-bip110/main/pools-v2.json'
export const poolsTreeUrl =
  'https://api.github.com/repos/Kilombino/mempool-bip110/git/trees/main'

// The BLAKE2b chain's maximum block weight.
export const blockWeightUnits = 800000

export const EXTERNAL_RETRY = {
  EXTERNAL_MAX_RETRY: 3,
  EXTERNAL_RETRY_INTERVAL: 5,
}

/** The chosen node's RPC bridge address (`<ip>:<port>`), `null` while it is absent. */
export const nodeRpcBridge = (effects: T.Effects, packageId: NodeId) =>
  sdk.host
    .getBridgeAddress(effects, {
      packageId,
      hostId: nodeRpc[packageId].hostId,
      internalPort: nodeRpc[packageId].port,
      ssl: false,
    })
    .const()

/** The chosen indexer's plaintext Electrum bridge address, `null` while absent. */
export const electrumBridge = (effects: T.Effects, packageId: IndexerId) =>
  sdk.host
    .getBridgeAddress(effects, {
      packageId,
      hostId: indexerElectrum[packageId].hostId,
      internalPort: indexerElectrum[packageId].port,
      ssl: false,
    })
    .const()

/** The chosen Lightning node's REST bridge address, `null` until its wallet is unlocked. */
export const lndRestBridge = (effects: T.Effects, packageId: LightningId) =>
  sdk.host
    .getBridgeAddress(effects, {
      packageId,
      hostId: controlHostId,
      internalPort: restPort,
    })
    .const()

// Performance profile presets. POLL_RATE_MS is the main-loop period;
// MEMPOOL_BLOCKS_AMOUNT is the depth of the Rust GBT projection.
export type PerformanceProfile = 'low-cpu' | 'balanced' | 'responsive'

export const PROFILES: Record<
  PerformanceProfile,
  { POLL_RATE_MS: number; MEMPOOL_BLOCKS_AMOUNT: number }
> = {
  'low-cpu': { POLL_RATE_MS: 8000, MEMPOOL_BLOCKS_AMOUNT: 4 },
  balanced: { POLL_RATE_MS: 4000, MEMPOOL_BLOCKS_AMOUNT: 6 },
  responsive: { POLL_RATE_MS: 2000, MEMPOOL_BLOCKS_AMOUNT: 8 },
}

export const DEFAULT_PROFILE: PerformanceProfile = 'low-cpu'

// totalmem() is the service-container share, 1 GiB below the host's MemTotal.
export const LOW_RAM_BYTES = 12 * 1024 ** 3

export const isLowRam = () => totalmem() < LOW_RAM_BYTES
