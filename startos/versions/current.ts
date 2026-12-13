import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = {
  en_US:
    'Signature icons (images v3.2.1-k5): inputs signed with the unified sighash (0x21-0x23, 0xa1-0xa3, BLAKE2b replay protection) were labelled SIGHASH_DEFAULT and hidden. They now show as SIGHASH_ALL | UNIFIED (and NONE/SINGLE/ACP variants), coloured like their base type.',
  es_ES:
    'Iconos de firma (imágenes v3.2.1-k5): las entradas firmadas con el sighash unificado (0x21-0x23, 0xa1-0xa3, protección anti-replay de BLAKE2b) salían como SIGHASH_DEFAULT y ocultas. Ahora se muestran como SIGHASH_ALL | UNIFIED (y sus variantes NONE/SINGLE/ACP), con el color de su tipo base.',
  de_DE:
    'Signatur-Symbole (Images v3.2.1-k5): Mit dem vereinheitlichten Sighash (0x21-0x23, 0xa1-0xa3, BLAKE2b-Replay-Schutz) signierte Eingänge wurden als SIGHASH_DEFAULT angezeigt und ausgeblendet. Jetzt erscheinen sie als SIGHASH_ALL | UNIFIED (und NONE/SINGLE/ACP-Varianten).',
  pl_PL:
    'Ikony podpisów (obrazy v3.2.1-k5): wejścia podpisane ujednoliconym sighash (0x21-0x23, 0xa1-0xa3, ochrona przed replay BLAKE2b) były oznaczane jako SIGHASH_DEFAULT i ukrywane. Teraz pokazują się jako SIGHASH_ALL | UNIFIED (oraz warianty NONE/SINGLE/ACP).',
  fr_FR:
    "Icônes de signature (images v3.2.1-k5) : les entrées signées avec le sighash unifié (0x21-0x23, 0xa1-0xa3, protection anti-rejeu BLAKE2b) apparaissaient comme SIGHASH_DEFAULT et masquées. Elles s'affichent maintenant comme SIGHASH_ALL | UNIFIED (et variantes NONE/SINGLE/ACP).",
}

export const current = VersionInfo.of({
  version: '3.2.1:6',
  releaseNotes: notes,
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
