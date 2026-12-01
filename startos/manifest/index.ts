import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'mempool-kilombino',
  title: 'Mempool Kilombino',
  license: 'AGPL',
  packageRepo: 'https://github.com/Kilombino/mempool-kilombino-startos',
  upstreamRepo: 'https://github.com/Kilombino/mempool-bip110',
  marketingUrl: 'https://mempool.kilombino.com',
  donationUrl: null,
  description: { short, long },
  volumes: ['cache', 'db', 'config', 'nodesmap'],
  images: {
    frontend: {
      source: {
        dockerTag:
          'ghcr.io/kilombino/mempool-kilombino-frontend:v3.2.1-k4@sha256:689bf8386b419268d789a297cc97ec6d6669a6e30e5012cc87d9c1706069704e',
      },
      arch: ['x86_64', 'aarch64'],
    },
    backend: {
      source: {
        dockerTag:
          'ghcr.io/kilombino/mempool-kilombino-backend:v3.2.1-k4@sha256:ac55fc2a8f12e598aa09659699779a54db1f8b900d88a1365d2d3a1909743989',
      },
      arch: ['x86_64', 'aarch64'],
    },
    'nodes-map': {
      source: {
        dockerTag:
          'ghcr.io/kilombino/mempool-kilombino-nodes-map:v3.2.1-k4@sha256:1b7d90dcc074dfbecf8228ac13b5108461235bf22dee76d4aae784fcdfbada6d',
      },
      arch: ['x86_64', 'aarch64'],
    },
    mariadb: {
      source: {
        dockerTag: 'mariadb:10.11.18',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
