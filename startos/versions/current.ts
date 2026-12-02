import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = {
  en_US:
    "Enable Lightning can now read Lightning XBT as well as Lightning Fork: it offers None, Lightning Fork or Lightning XBT (the same node software under Kilombino's package id). Before, the Lightning tab could only use Lightning Fork, so a server running Lightning XBT alone had no way to show it. An existing choice stays on Lightning Fork.",
  es_ES:
    'Habilitar Lightning ya puede leer Lightning XBT además de Lightning Fork: ofrece Ninguno, Lightning Fork o Lightning XBT (el mismo nodo con el id de paquete de Kilombino). Antes la pestaña Lightning solo podía usar Lightning Fork, así que un servidor que solo tenía Lightning XBT no podía mostrarla. Una elección ya hecha sigue en Lightning Fork.',
  de_DE:
    'Lightning aktivieren kann jetzt neben Lightning Fork auch Lightning XBT lesen: zur Wahl stehen Keiner, Lightning Fork oder Lightning XBT (dieselbe Node-Software unter Kilombinos Paket-ID). Bisher konnte der Lightning-Tab nur Lightning Fork nutzen, ein Server nur mit Lightning XBT konnte ihn also nicht zeigen. Eine bestehende Wahl bleibt bei Lightning Fork.',
  pl_PL:
    'Włącz Lightning może teraz czytać Lightning XBT oprócz Lightning Fork: do wyboru są Brak, Lightning Fork i Lightning XBT (to samo oprogramowanie węzła pod identyfikatorem pakietu Kilombino). Wcześniej karta Lightning mogła używać tylko Lightning Fork, więc serwer z samym Lightning XBT nie mógł jej pokazać. Dotychczasowy wybór zostaje przy Lightning Fork.',
  fr_FR:
    "Activer Lightning peut désormais lire Lightning XBT en plus de Lightning Fork : au choix Aucun, Lightning Fork ou Lightning XBT (le même logiciel de nœud sous l'identifiant de paquet de Kilombino). Avant, l'onglet Lightning ne pouvait utiliser que Lightning Fork, donc un serveur avec seulement Lightning XBT ne pouvait pas l'afficher. Un choix existant reste sur Lightning Fork.",
}

export const current = VersionInfo.of({
  version: '3.2.1:4',
  releaseNotes: notes,
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
