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
          'ghcr.io/kilombino/mempool-kilombino-frontend:v3.2.1-k3@sha256:d5afa8f8d00e2025543e0fc1837887bd41bb2dc19d208edbfbed1ff6c08e9f17',
      },
      arch: ['x86_64', 'aarch64'],
    },
    backend: {
      source: {
        dockerTag:
          'ghcr.io/kilombino/mempool-kilombino-backend:v3.2.1-k3@sha256:6527985a1a56f2be12c01a69d365960d831077b01b4efd7e12cebe5b7c3e4e94',
      },
      arch: ['x86_64', 'aarch64'],
    },
    'nodes-map': {
      source: {
        dockerTag:
          'ghcr.io/kilombino/mempool-kilombino-nodes-map:v3.2.1-k3@sha256:1b7d90dcc074dfbecf8228ac13b5108461235bf22dee76d4aae784fcdfbada6d',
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
