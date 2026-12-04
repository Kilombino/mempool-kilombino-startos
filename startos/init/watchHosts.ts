import { configJson } from '../fileModels/mempool-config.json'
import { chosenIndexer, chosenNode, storeJson } from '../fileModels/store.json'
import { sdk } from '../sdk'
import {
  electrumBridge,
  hostPort,
  lndRestBridge,
  nodeRpcBridge,
  settled,
} from '../utils'

/**
 * Pins the chosen node's (Knots (BLAKE2b) Companion or Bitcoin Knots), the
 * chosen indexer's (Electrs Pruned or Fulcrum) and (with Lightning on) the chosen
 * Lightning node's (Lightning Fork or Lightning XBT)
 * bridge addresses into mempool-config.json. Each read is reactive, so this
 * re-runs, and main restarts the backend, only when an address changes. An
 * absent dependency is left out rather than written as a fake address, and
 * `MEMPOOL.BACKEND` follows whether Electrum resolved.
 */
export const watchHosts = sdk.setupOnInit(async (effects, _) => {
  const lightning = await settled(() =>
    configJson.read((c) => c.LIGHTNING).const(effects),
  )
  const node = await nodeRpcBridge(effects, await chosenNode(effects))
  const electrum = await electrumBridge(effects, await chosenIndexer(effects))
  const lightningNode = lightning?.ENABLED
    ? ((await settled(() =>
        storeJson.read((s) => s.lightningNode).const(effects),
      )) ?? 'lightning-fork')
    : null
  const lndRest = lightningNode
    ? await lndRestBridge(effects, lightningNode)
    : null

  await configJson.merge(
    effects,
    {
      ...(node && { CORE_RPC: hostPort(node) }),
      MEMPOOL: { BACKEND: electrum ? 'electrum' : 'none' },
      ...(electrum && {
        ELECTRUM: { ...hostPort(electrum), TLS_ENABLED: false },
      }),
      ...(lndRest && { LND: { REST_API_URL: `https://${lndRest}` } }),
    },
    { allowWriteAfterConst: true },
  )
})
