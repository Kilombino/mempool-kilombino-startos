import { FileHelper, T, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import {
  defaultIndexerId,
  defaultNodeId,
  IndexerId,
  indexerIds,
  lightningIds,
  NodeId,
  nodeIds,
  settled,
} from '../utils'

// The package's own choices, kept out of mempool-config.json, which is the
// backend's file. lightningNode is the Lightning node the Lightning tab reads
// while LIGHTNING.ENABLED is on: Paul's Lightning Fork, or Kilombino's Lightning
// XBT (the same node software under its own package id). Missing, as on every
// install from before 3.2.1:4, it is Lightning Fork, the only one then offered.
// node and indexer are the Bitcoin node and the Electrum server the explorer
// reads (Bitcoin Node and Indexer). Missing, they are the defaults: Bitcoin
// Knots and Fulcrum (BLAKE2b). Before 3.3.3:1 missing meant Knots (BLAKE2b)
// Companion and Electrs Pruned; 3.3.3:1's migration writes those down for an
// earlier install that never chose, so it keeps reading them.
const shape = z.object({
  lightningNode: z.enum(lightningIds).catch('lightning-fork'),
  node: z.enum(nodeIds).catch(defaultNodeId),
  indexer: z.enum(indexerIds).catch(defaultIndexerId),
})

export const storeJson = FileHelper.json(
  {
    base: sdk.volumes.config,
    subpath: '/startos-store.json',
  },
  shape,
)

/** The chosen node, read reactively; the default while the file is absent. */
export const chosenNode = async (effects: T.Effects): Promise<NodeId> =>
  (await settled(() => storeJson.read((s) => s.node).const(effects))) ??
  defaultNodeId

/** The chosen indexer, read reactively; the default while the file is absent. */
export const chosenIndexer = async (effects: T.Effects): Promise<IndexerId> =>
  (await settled(() => storeJson.read((s) => s.indexer).const(effects))) ??
  defaultIndexerId
