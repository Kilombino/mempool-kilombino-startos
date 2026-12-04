import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = {
  en_US:
    'New action Bitcoin Node and Indexer: the explorer can now read Bitcoin Knots under the standard Bitcoin id (bitcoind, version 29.4.3 or later, as on the mempool.guide and Kilombino registries) instead of Knots (BLAKE2b) Companion, and Fulcrum (BLAKE2b) instead of Electrs Pruned. Only the chosen node and indexer are required, so a server that already runs Bitcoin Knots and Fulcrum (BLAKE2b) no longer needs a second node and a resync. The nodes map follows the chosen node. An existing install keeps Knots (BLAKE2b) Companion and Electrs Pruned.',
  es_ES:
    'Nueva acción Nodo Bitcoin e indexador: el explorador ya puede leer Bitcoin Knots con el id estándar de Bitcoin (bitcoind, versión 29.4.3 o posterior, como en las tiendas de mempool.guide y de Kilombino) en vez de Knots (BLAKE2b) Companion, y Fulcrum (BLAKE2b) en vez de Electrs Pruned. Solo se requieren el nodo y el indexador elegidos, así que un servidor que ya tiene Bitcoin Knots y Fulcrum (BLAKE2b) ya no necesita un segundo nodo ni volver a sincronizar. El mapa de nodos sigue al nodo elegido. Una instalación existente sigue con Knots (BLAKE2b) Companion y Electrs Pruned.',
  de_DE:
    'Neue Aktion Bitcoin-Node und Indexer: Der Explorer kann jetzt Bitcoin Knots unter der Standard-Bitcoin-ID (bitcoind, Version 29.4.3 oder neuer, wie in den Registries von mempool.guide und Kilombino) statt Knots (BLAKE2b) Companion lesen, und Fulcrum (BLAKE2b) statt Electrs Pruned. Nur der gewählte Node und Indexer sind erforderlich, ein Server mit Bitcoin Knots und Fulcrum (BLAKE2b) braucht also keinen zweiten Node und keine neue Synchronisierung mehr. Die Node-Karte folgt dem gewählten Node. Eine bestehende Installation bleibt bei Knots (BLAKE2b) Companion und Electrs Pruned.',
  pl_PL:
    'Nowa akcja Węzeł Bitcoin i indekser: eksplorator może teraz czytać Bitcoin Knots pod standardowym identyfikatorem Bitcoin (bitcoind, wersja 29.4.3 lub nowsza, jak w repozytoriach mempool.guide i Kilombino) zamiast Knots (BLAKE2b) Companion, oraz Fulcrum (BLAKE2b) zamiast Electrs Pruned. Wymagane są tylko wybrany węzeł i indekser, więc serwer, który już ma Bitcoin Knots i Fulcrum (BLAKE2b), nie potrzebuje drugiego węzła ani ponownej synchronizacji. Mapa węzłów korzysta z wybranego węzła. Istniejąca instalacja zostaje przy Knots (BLAKE2b) Companion i Electrs Pruned.',
  fr_FR:
    "Nouvelle action Nœud Bitcoin et indexeur : l'explorateur peut désormais lire Bitcoin Knots sous l'identifiant Bitcoin standard (bitcoind, version 29.4.3 ou ultérieure, comme dans les registres de mempool.guide et de Kilombino) au lieu de Knots (BLAKE2b) Companion, et Fulcrum (BLAKE2b) au lieu d'Electrs Pruned. Seuls le nœud et l'indexeur choisis sont requis, donc un serveur qui a déjà Bitcoin Knots et Fulcrum (BLAKE2b) n'a plus besoin d'un second nœud ni d'une resynchronisation. La carte des nœuds suit le nœud choisi. Une installation existante reste sur Knots (BLAKE2b) Companion et Electrs Pruned.",
}

export const current = VersionInfo.of({
  version: '3.2.1:5',
  releaseNotes: notes,
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
