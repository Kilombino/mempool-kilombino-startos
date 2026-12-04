import { sdk } from '../sdk'
import { enableLightning } from './enableLightning'
import { nodeAndIndexer } from './nodeAndIndexer'
import { indexingAndPerformance } from './indexingAndPerformance'
import { clearBackendCache } from './clearBackendCache'

export const actions = sdk.Actions.of()
  .addAction(nodeAndIndexer)
  .addAction(enableLightning)
  .addAction(indexingAndPerformance)
  .addAction(clearBackendCache)
