export const short = {
  en_US: 'Mempool explorer for the Bitcoin BLAKE2b chain, by Kilombino',
  es_ES: 'Explorador Mempool para la cadena Bitcoin BLAKE2b, de Kilombino',
  de_DE: 'Mempool-Explorer für die Bitcoin-BLAKE2b-Chain, von Kilombino',
  pl_PL: 'Eksplorator Mempool dla łańcucha Bitcoin BLAKE2b, od Kilombino',
  fr_FR: 'Explorateur Mempool pour la chaîne Bitcoin BLAKE2b, par Kilombino',
}

export const long = {
  en_US:
    'The explorer that runs at mempool.kilombino.com, on your own server: blocks, transactions, addresses, fees and the mempool of the Bitcoin BLAKE2b chain (BTC), read from your own node. It needs a full (unpruned) node with txindex: Bitcoin Knots or the Knots (BLAKE2b) Companion, with Fulcrum (BLAKE2b) or Electrs Pruned for address lookups; choose them with the Bitcoin Node and Indexer action. It adds what that chain needs: 164-byte headers and 800,000 weight units per block, a mining dashboard that recognizes its pools, BTC prices, and a world map of the nodes your node finds on the network. With Lightning Fork it also shows the Lightning network on that chain. It installs alongside the official Mempool and Mempool Pruned.',
  es_ES:
    'El explorador de mempool.kilombino.com, en tu propio servidor: bloques, transacciones, direcciones, comisiones y el mempool de la cadena Bitcoin BLAKE2b (BTC), leídos de tu propio nodo. Necesita un nodo completo (sin podar) con txindex: Bitcoin Knots o el Knots (BLAKE2b) Companion, con Fulcrum (BLAKE2b) o Electrs Pruned para las búsquedas de direcciones; se eligen con la acción Nodo Bitcoin e indexador. Añade lo que esa cadena necesita: cabeceras de 164 bytes y bloques de 800.000 unidades de peso, un panel de minería que reconoce sus pools, precios de BTC y un mapa mundial de los nodos que tu nodo encuentra en la red. Con Lightning Fork muestra también la red Lightning de esa cadena. Se instala junto al Mempool oficial y Mempool Pruned.',
  de_DE:
    'Der Explorer von mempool.kilombino.com auf Ihrem eigenen Server: Blöcke, Transaktionen, Adressen, Gebühren und der Mempool der Bitcoin-BLAKE2b-Chain (BTC), gelesen von Ihrem eigenen Node. Er benötigt einen vollständigen (nicht beschnittenen) Node mit txindex: Bitcoin Knots oder den Knots (BLAKE2b) Companion, dazu Fulcrum (BLAKE2b) oder Electrs Pruned für Adressabfragen; ausgewählt mit der Aktion Bitcoin-Node und Indexer. Er ergänzt, was diese Chain braucht: 164-Byte-Header und Blöcke mit 800.000 Gewichtseinheiten, ein Mining-Dashboard, das ihre Pools erkennt, BTC-Preise und eine Weltkarte der Nodes, die Ihr Node im Netzwerk findet. Mit Lightning Fork zeigt er auch das Lightning-Netzwerk dieser Chain. Er lässt sich neben dem offiziellen Mempool und Mempool Pruned installieren.',
  pl_PL:
    'Eksplorator z mempool.kilombino.com na Twoim własnym serwerze: bloki, transakcje, adresy, opłaty i mempool łańcucha Bitcoin BLAKE2b (BTC), odczytywane z Twojego własnego węzła. Wymaga pełnego (nieprzyciętego) węzła z txindex: Bitcoin Knots lub Knots (BLAKE2b) Companion, oraz Fulcrum (BLAKE2b) lub Electrs Pruned do wyszukiwania adresów; wybierasz je akcją Węzeł Bitcoin i indekser. Dodaje to, czego ten łańcuch potrzebuje: nagłówki 164-bajtowe i bloki o wadze 800 000 jednostek, panel wydobycia rozpoznający jego pule, ceny BTC oraz mapę świata węzłów, które Twój węzeł znajduje w sieci. Z Lightning Fork pokazuje też sieć Lightning tego łańcucha. Instaluje się obok oficjalnego Mempool i Mempool Pruned.',
  fr_FR:
    "L'explorateur de mempool.kilombino.com, sur votre propre serveur : blocs, transactions, adresses, frais et mempool de la chaîne Bitcoin BLAKE2b (BTC), lus depuis votre propre nœud. Il faut un nœud complet (non élagué) avec txindex : Bitcoin Knots ou le Knots (BLAKE2b) Companion, avec Fulcrum (BLAKE2b) ou Electrs Pruned pour les recherches d'adresses ; on les choisit avec l'action Nœud Bitcoin et indexeur. Il ajoute ce dont cette chaîne a besoin : en-têtes de 164 octets et blocs de 800 000 unités de poids, un tableau de bord du minage qui reconnaît ses pools, les prix du BTC et une carte du monde des nœuds que votre nœud trouve sur le réseau. Avec Lightning Fork, il affiche aussi le réseau Lightning de cette chaîne. Il s'installe à côté du Mempool officiel et de Mempool Pruned.",
}

export const nodeDescription = {
  en_US:
    'Supplies the blocks, transactions and mempool of the BLAKE2b chain. Needs a full (unpruned) node with txindex: Bitcoin Knots or the Knots (BLAKE2b) Companion. Choose with the Bitcoin Node and Indexer action.',
  es_ES:
    'Proporciona los bloques, las transacciones y el mempool de la cadena BLAKE2b. Necesita un nodo completo (sin podar) con txindex: Bitcoin Knots o el Knots (BLAKE2b) Companion. Se elige con la acción Nodo Bitcoin e indexador.',
  de_DE:
    'Liefert die Blöcke, Transaktionen und den Mempool der BLAKE2b-Chain. Benötigt einen vollständigen (nicht beschnittenen) Node mit txindex: Bitcoin Knots oder den Knots (BLAKE2b) Companion. Auswahl mit der Aktion Bitcoin-Node und Indexer.',
  pl_PL:
    'Dostarcza bloki, transakcje i mempool łańcucha BLAKE2b. Wymaga pełnego (nieprzyciętego) węzła z txindex: Bitcoin Knots lub Knots (BLAKE2b) Companion. Wybór akcją Węzeł Bitcoin i indekser.',
  fr_FR:
    "Fournit les blocs, les transactions et le mempool de la chaîne BLAKE2b. Nécessite un nœud complet (non élagué) avec txindex : Bitcoin Knots ou le Knots (BLAKE2b) Companion. À choisir avec l'action Nœud Bitcoin et indexeur.",
}

export const electrsDescription = {
  en_US:
    'Answers address lookups: Fulcrum (BLAKE2b) or Electrs Pruned, either one on top of the full node. Choose with the Bitcoin Node and Indexer action.',
  es_ES:
    'Responde a las búsquedas de direcciones: Fulcrum (BLAKE2b) o Electrs Pruned, cualquiera de los dos sobre el nodo completo. Se elige con la acción Nodo Bitcoin e indexador.',
  de_DE:
    'Beantwortet Adressabfragen: Fulcrum (BLAKE2b) oder Electrs Pruned, beide auf dem vollständigen Node. Auswahl mit der Aktion Bitcoin-Node und Indexer.',
  pl_PL:
    'Obsługuje wyszukiwanie adresów: Fulcrum (BLAKE2b) lub Electrs Pruned, każdy z nich na pełnym węźle. Wybór akcją Węzeł Bitcoin i indekser.',
  fr_FR:
    "Répond aux recherches d'adresses : Fulcrum (BLAKE2b) ou Electrs Pruned, l'un ou l'autre sur le nœud complet. À choisir avec l'action Nœud Bitcoin et indexeur.",
}

export const lndDescription = {
  en_US: 'Used to provide Lightning Network data',
  es_ES: 'Se usa para proporcionar datos de la red Lightning',
  de_DE: 'Wird verwendet, um Lightning-Netzwerkdaten bereitzustellen',
  pl_PL: 'Używany do dostarczania danych sieci Lightning',
  fr_FR: 'Utilisé pour fournir les données du réseau Lightning',
}
