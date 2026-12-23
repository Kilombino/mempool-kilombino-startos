import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = {
  en_US:
    "Upstream mempool v3.3.3 (images v3.3.3-k6): newer Angular, Node.js and nginx and the backend dependency security updates of v3.3.3. Address pages show the balance history and UTXO counts from your Electrum server (Electrs Pruned or Fulcrum), with limits so one huge address can't stall it. The mining pools chart lists the DATUM miners under each pool. A transaction page opens with full details on phones too. Mining pool list updated (Paperclip Pool link and logo, M*A*S*H, Tyger Pool).",
  es_ES:
    'Mempool original v3.3.3 (imágenes v3.3.3-k6): Angular, Node.js y nginx más nuevos y las actualizaciones de seguridad de dependencias del backend de v3.3.3. Las páginas de dirección muestran el historial de saldo y el número de UTXO desde tu servidor Electrum (Electrs Pruned o Fulcrum), con límites para que una dirección enorme no lo atasque. El gráfico de pools lista los mineros DATUM bajo cada pool. La página de una transacción se abre con todos los detalles también en el móvil. Lista de pools actualizada (enlace y logo de Paperclip Pool, M*A*S*H, Tyger Pool).',
  de_DE:
    'Upstream mempool v3.3.3 (Images v3.3.3-k6): neueres Angular, Node.js und nginx sowie die Sicherheitsupdates der Backend-Abhängigkeiten aus v3.3.3. Adressseiten zeigen den Saldoverlauf und die UTXO-Anzahl von deinem Electrum-Server (Electrs Pruned oder Fulcrum), mit Grenzen, damit eine riesige Adresse ihn nicht blockiert. Das Mining-Pool-Diagramm listet die DATUM-Miner unter jedem Pool. Eine Transaktionsseite öffnet auch auf dem Handy mit allen Details. Pool-Liste aktualisiert (Paperclip Pool Link und Logo, M*A*S*H, Tyger Pool).',
  pl_PL:
    'Upstream mempool v3.3.3 (obrazy v3.3.3-k6): nowsze Angular, Node.js i nginx oraz aktualizacje bezpieczeństwa zależności backendu z v3.3.3. Strony adresów pokazują historię salda i liczbę UTXO z Twojego serwera Electrum (Electrs Pruned lub Fulcrum), z limitami, aby jeden ogromny adres go nie zablokował. Wykres pooli wydobywczych pokazuje górników DATUM pod każdym poolem. Strona transakcji otwiera się z pełnymi szczegółami także na telefonie. Zaktualizowana lista pooli (link i logo Paperclip Pool, M*A*S*H, Tyger Pool).',
  fr_FR:
    "Mempool upstream v3.3.3 (images v3.3.3-k6) : Angular, Node.js et nginx plus récents et les mises à jour de sécurité des dépendances du backend de la v3.3.3. Les pages d'adresse affichent l'historique du solde et le nombre d'UTXO depuis votre serveur Electrum (Electrs Pruned ou Fulcrum), avec des limites pour qu'une adresse énorme ne le bloque pas. Le graphique des pools liste les mineurs DATUM sous chaque pool. La page d'une transaction s'ouvre avec tous les détails aussi sur mobile. Liste des pools mise à jour (lien et logo de Paperclip Pool, M*A*S*H, Tyger Pool).",
}

export const current = VersionInfo.of({
  version: '3.3.3:0',
  releaseNotes: notes,
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
