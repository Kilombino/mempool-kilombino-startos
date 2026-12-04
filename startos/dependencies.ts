import type { T } from '@start9labs/start-sdk'
import type { autoconfig as knotsAutoconfig } from 'knots-blake2b-startos/startos/actions/config/autoconfig'
import { configJson } from './fileModels/mempool-config.json'
import { chosenIndexer, chosenNode, storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import {
  electrsDescription,
  lndDescription,
  nodeDescription,
} from './manifest/i18n'
import { sdk } from './sdk'
import { LightningId, NodeId, settled } from './utils'

// The node's Auto-Configure action, typed from the Companion's package. Only the
// id is used at runtime; importing the action itself would bundle that package's
// native disk-usage module, built for the packing host's architecture. Horizon's
// Knots has the same id, and its form has the same `prune` and `txindex` fields.
const autoconfig = { id: 'autoconfig' } as unknown as typeof knotsAutoconfig

// Unlike Mempool Pruned, this fork looks confirmed transactions up with
// `getrawtransaction` and no block hash, which only a node with txindex answers,
// and txindex cannot run on a pruned node. Both nodes' Auto-Configure actions
// (id `autoconfig`) take `prune` and `txindex`.
const fullNodeTask = (packageId: NodeId) => async (effects: T.Effects) => {
  await sdk.action.createTask(effects, packageId, autoconfig, 'critical', {
    input: {
      kind: 'partial',
      accept: [{ prune: 0, txindex: true }],
      set: { prune: 0, txindex: true },
    },
    when: { condition: 'input-not-matches', once: false },
    reason: i18n(
      'Mempool Kilombino needs a full (unpruned) node with the transaction index on',
    ),
  })
}

// The node is Knots (BLAKE2b) Companion or Bitcoin Knots under the `bitcoind`
// id (Bitcoin Node and Indexer chooses); only the chosen one is required.
const knotsBlake2b = sdk.Dependency.optional('knots-blake2b', {
  description: nodeDescription,
  metadata: {
    title: 'Bitcoin Knots (BLAKE2b) Companion',
    icon: 'https://raw.githubusercontent.com/paulscode/knots-blake2b-startos/main/dep-icon.png',
  },
  kind: 'running',
  // 29.4.3 is the release that follows the chain past block 979919.
  versionRange: '>=29.4.3:0',
  // `chain` fails while the node is below the BLAKE2b activation height.
  healthChecks: ['node', 'chain'],
  enabled: async ({ effects }) =>
    (await chosenNode(effects)) === 'knots-blake2b',
}).withInit(fullNodeTask('knots-blake2b'))

const bitcoind = sdk.Dependency.optional('bitcoind', {
  description: nodeDescription,
  metadata: {
    title: 'Bitcoin Knots',
    icon: 'https://raw.githubusercontent.com/horizon-btc/knots-startos/master/dep-icon.svg',
  },
  kind: 'running',
  // Only the Knots flavor follows the BLAKE2b chain (Bitcoin Core's `bitcoind`
  // does not satisfy a #knots range), from 29.4.3 on, as for the Companion.
  versionRange: '>=#knots:29.4.3:0',
  // `bitcoind` is its RPC daemon (ready once the cookie exists and RPC
  // listens); the same check Fulcrum (BLAKE2b) requires of it.
  healthChecks: ['bitcoind'],
  enabled: async ({ effects }) => (await chosenNode(effects)) === 'bitcoind',
}).withInit(fullNodeTask('bitcoind'))

// The Electrum server is Electrs Pruned or Fulcrum (BLAKE2b); only the chosen
// one is required.
const electrsPruned = sdk.Dependency.optional('electrs-pruned', {
  description: electrsDescription,
  metadata: {
    title: 'Electrs Pruned',
    icon: 'https://raw.githubusercontent.com/paulscode/electrs-pruned-startos/master/dep-icon.png',
  },
  kind: 'running',
  // 0.11.1:48 keeps indexing past the chain split under Knots 29.4.3.
  versionRange: '>=0.11.1:48',
  healthChecks: ['electrs', 'sync'],
  enabled: async ({ effects }) =>
    (await chosenIndexer(effects)) === 'electrs-pruned',
})

const fulcrum = sdk.Dependency.optional('fulcrum', {
  description: electrsDescription,
  metadata: {
    title: 'Fulcrum (BLAKE2b)',
    icon: 'https://raw.githubusercontent.com/privkeyio/fulcrum-startos/master/icon.png',
  },
  kind: 'running',
  // #blake is Fulcrum that reads the 164-byte headers; 2.1.2:0 is its first
  // release. The standard flavor stops at the activation block.
  versionRange: '>=#blake:2.1.2:0',
  // `primary` is its Electrum port listening, which it opens only once synced.
  healthChecks: ['primary', 'sync-progress'],
  enabled: async ({ effects }) => (await chosenIndexer(effects)) === 'fulcrum',
})

// The Lightning node the Lightning tab reads, when it is on: Lightning Fork or
// Lightning XBT (Enable Lightning chooses). Only the chosen one is required.
// Its `chain-identity` check confirms its node is on the BLAKE2b chain.
const chosen = async (effects: T.Effects, id: LightningId) => {
  const enabled = await settled(() =>
    configJson.read((c) => c.LIGHTNING.ENABLED).const(effects),
  )
  if (!enabled) return false
  const node =
    (await settled(() =>
      storeJson.read((s) => s.lightningNode).const(effects),
    )) ?? 'lightning-fork'
  return node === id
}

const lightningFork = sdk.Dependency.optional('lightning-fork', {
  description: lndDescription,
  metadata: {
    title: 'Lightning Fork',
    icon: 'https://raw.githubusercontent.com/paulscode/lightning-fork-startos/master/icon.png',
  },
  kind: 'running',
  versionRange: '>=0.21.3-beta.16:0',
  healthChecks: ['lnd', 'sync-progress', 'chain-identity'],
  enabled: async ({ effects }) => chosen(effects, 'lightning-fork'),
})

const lightningXbt = sdk.Dependency.optional('lightning-xbt', {
  description: lndDescription,
  metadata: {
    title: 'Lightning XBT',
    icon: 'https://raw.githubusercontent.com/Kilombino/lightning-xbt-startos/lightning-xbt/icon.png',
  },
  kind: 'running',
  // 0.21.6-beta.23:0 is the first Lightning XBT release.
  versionRange: '>=0.21.6-beta.23:0',
  healthChecks: ['lnd', 'sync-progress', 'chain-identity'],
  enabled: async ({ effects }) => chosen(effects, 'lightning-xbt'),
})

export const dependencies = sdk.Dependencies.of()
  .addDependency(knotsBlake2b)
  .addDependency(bitcoind)
  .addDependency(electrsPruned)
  .addDependency(fulcrum)
  .addDependency(lightningFork)
  .addDependency(lightningXbt)
