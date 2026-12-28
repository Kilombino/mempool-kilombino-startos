import { FileHelper, IMPOSSIBLE, VersionInfo, z } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { sdk } from '../sdk'
import { IndexerId, indexerIds, NodeId, nodeIds } from '../utils'

const notes = {
  en_US:
    'New installs now default to Bitcoin Knots and Fulcrum (BLAKE2b) as the node and Electrum server. Existing installs keep the node and server they use. Descriptions now say plainly what is needed: a full (unpruned) node with txindex, either Bitcoin Knots or the Knots (BLAKE2b) Companion, with Fulcrum (BLAKE2b) or Electrs Pruned, chosen with Bitcoin Node and Indexer.',
}

// startos-store.json as written, before storeJson's `.catch` fills a missing
// node or indexer with today's default.
const storedChoices = FileHelper.json(
  { base: sdk.volumes.config, subpath: '/startos-store.json' },
  z.looseObject({ node: z.unknown(), indexer: z.unknown() }),
)

// Before 3.3.3:1 a missing node or indexer meant Knots (BLAKE2b) Companion and
// Electrs Pruned, which every earlier install that never ran Bitcoin Node and
// Indexer therefore reads. The defaults are now Bitcoin Knots and Fulcrum
// (BLAKE2b) for new installs, so write the old ones down for those installs.
// A fresh install has no data version and never runs this.
const OLD_NODE: NodeId = 'knots-blake2b'
const OLD_INDEXER: IndexerId = 'electrs-pruned'

export const current = VersionInfo.of({
  version: '3.3.3:1',
  releaseNotes: notes,
  migrations: {
    up: async ({ effects }) => {
      // An unreadable file reads as empty, as storeJson.merge treats it.
      const stored = await storedChoices
        .read()
        .once()
        .catch(() => null)
      const has = <T extends string>(ids: readonly T[], v: unknown) =>
        ids.includes(v as T)
      const keep: { node?: NodeId; indexer?: IndexerId } = {}
      if (!has(nodeIds, stored?.node)) keep.node = OLD_NODE
      if (!has(indexerIds, stored?.indexer)) keep.indexer = OLD_INDEXER
      if (keep.node || keep.indexer) await storeJson.merge(effects, keep)
    },
    down: IMPOSSIBLE,
  },
})
