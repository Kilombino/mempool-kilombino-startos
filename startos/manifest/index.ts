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
          'ghcr.io/kilombino/mempool-kilombino-frontend:v3.3.3-k6@sha256:0263ec7c9a61c9e901d6f15e13f5507a45d3872cbbc038177521c71525f3bece',
      },
      arch: ['x86_64', 'aarch64'],
    },
    backend: {
      source: {
        dockerTag:
          'ghcr.io/kilombino/mempool-kilombino-backend:v3.3.3-k6@sha256:ce0058e04bae4ac86b0da500e487fdfbc4ce8403b22833c184932476ad0ff891',
      },
      arch: ['x86_64', 'aarch64'],
    },
    'nodes-map': {
      source: {
        dockerTag:
          'ghcr.io/kilombino/mempool-kilombino-nodes-map:v3.3.3-k6@sha256:5740252e8bdca5c86f57ef1a66ca0cf75f7abaddd4bcb4e7d1d079c173d52b6c',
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
