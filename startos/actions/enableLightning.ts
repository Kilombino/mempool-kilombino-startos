import { configJson } from '../fileModels/mempool-config.json'
import { storeJson } from '../fileModels/store.json'
import { sdk } from '../sdk'
import { isLowRam, lndCertPath, lndMacaroonPath, settled } from '../utils'
import { i18n } from '../i18n'
const { InputSpec, Value } = sdk

const lowRamWarning = isLowRam()
  ? i18n(
      'Lightning network data is memory-intensive and is recommended only on devices with 16 GB of RAM or more. Running it alongside Bitcoin and an Electrum indexer on a smaller device can trigger out-of-memory crashes that take down Mempool or one of its dependencies.',
    )
  : null

// Lightning Fork and Lightning XBT are the same node software (LND on the
// BLAKE2b chain) under two package ids, so either serves the Lightning tab.
const lightningInputSpec = InputSpec.of({
  lightning: Value.select({
    name: i18n('Lightning Node'),
    description: i18n(
      "- Lightning Fork: the Lightning tab shows the BLAKE2b chain's Lightning network as Lightning Fork on this server sees it.\n- Lightning XBT: the same, from Lightning XBT on this server.\n- None: the Lightning tab is hidden.",
    ),
    default: 'none',
    values: {
      none: i18n('None'),
      'lightning-fork': i18n('Lightning Fork'),
      'lightning-xbt': i18n('Lightning XBT'),
    },
  }),
})

export const enableLightning = sdk.Action.withInput(
  'enable-lightning',

  {
    name: i18n('Enable Lightning'),
    description: i18n(
      'Use this setting to select the Lightning node used to serve network data to the Lightning tab in Mempool',
    ),
    warning: lowRamWarning,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  lightningInputSpec,

  async ({ effects }) => {
    const config = await configJson.read().const(effects)
    if (!config) throw new Error('Config file not found')
    if (!config.LIGHTNING.ENABLED) return { lightning: 'none' as const }
    const node =
      (await settled(() =>
        storeJson.read((s) => s.lightningNode).const(effects),
      )) ?? 'lightning-fork'
    return { lightning: node }
  },

  async ({ effects, input }) => {
    if (input.lightning !== 'none') {
      await storeJson.merge(effects, { lightningNode: input.lightning })
    }
    await configJson.merge(
      effects,
      input.lightning !== 'none'
        ? {
            LIGHTNING: { ENABLED: true, BACKEND: 'lnd' },
            LND: { TLS_CERT_PATH: lndCertPath, MACAROON_PATH: lndMacaroonPath },
          }
        : { LIGHTNING: { ENABLED: false } },
    )
  },
)
