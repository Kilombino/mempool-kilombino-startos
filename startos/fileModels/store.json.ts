import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { lightningIds } from '../utils'

// The package's own choices, kept out of mempool-config.json, which is the
// backend's file. lightningNode is the Lightning node the Lightning tab reads
// while LIGHTNING.ENABLED is on: Paul's Lightning Fork, or Kilombino's Lightning
// XBT (the same node software under its own package id). Missing, as on every
// install from before 3.2.1:4, it is Lightning Fork, the only one then offered.
const shape = z.object({
  lightningNode: z.enum(lightningIds).catch('lightning-fork'),
})

export const storeJson = FileHelper.json(
  {
    base: sdk.volumes.config,
    subpath: '/startos-store.json',
  },
  shape,
)
