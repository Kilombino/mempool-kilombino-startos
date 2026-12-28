import { chosenIndexer, chosenNode, storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { defaultIndexerId, defaultNodeId, nodeIds } from '../utils'
const { InputSpec, Value } = sdk

// Both nodes are Knots on the BLAKE2b chain and both indexers serve it, so the
// database and the cache stay valid across a switch: only the addresses change.
const inputSpec = InputSpec.of({
  node: Value.select({
    name: i18n('Bitcoin Node'),
    description: i18n(
      "- Bitcoin Knots (BLAKE2b) Companion: Paul Lamb's node for the BLAKE2b chain (package knots-blake2b).\n- Bitcoin Knots: Bitcoin Knots under the standard Bitcoin id (package bitcoind), version 29.4.3 or later, as on the mempool.guide and Kilombino registries.\nEither one must be a full (unpruned) node with the transaction index on; a task asks for it.",
    ),
    default: defaultNodeId,
    values: {
      'knots-blake2b': i18n('Bitcoin Knots (BLAKE2b) Companion'),
      bitcoind: i18n('Bitcoin Knots'),
    },
  }),
  indexer: Value.select({
    name: i18n('Electrum Server'),
    description: i18n(
      "- Electrs Pruned: Paul Lamb's Electrum server, which runs on Bitcoin Knots (BLAKE2b) Companion.\n- Fulcrum (BLAKE2b): the BLAKE2b flavor of Fulcrum, which runs on Bitcoin Knots.\nThe one you choose must be installed, synced and running on this server.",
    ),
    default: defaultIndexerId,
    values: {
      'electrs-pruned': i18n('Electrs Pruned'),
      fulcrum: i18n('Fulcrum (BLAKE2b)'),
    },
  }),
})

export const nodeAndIndexer = sdk.Action.withInput(
  'node-and-indexer',

  {
    name: i18n('Bitcoin Node and Indexer'),
    description: i18n(
      'Choose the Bitcoin node and the Electrum server this explorer reads',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  inputSpec,

  async ({ effects }) => ({
    node: await chosenNode(effects),
    indexer: await chosenIndexer(effects),
  }),

  async ({ effects, input }) => {
    await storeJson.merge(effects, { node: input.node, indexer: input.indexer })
    // The full-node task on the node no longer chosen would otherwise stay
    // there, critical, although nothing needs it now.
    for (const id of nodeIds) {
      if (id !== input.node)
        await sdk.action.clearTask(effects, `${id}:autoconfig`)
    }
  },
)
