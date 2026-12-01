import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = {
  en_US:
    'NonKYC renamed the market (images v3.2.1-k4): on 1 Dec 2026 BTCB2/USDT and BTCB2/BTC became XBT/USDT and XBT/BTC, and the old names stopped answering, so the USD price and the "1 BTC =" Poolsats figure went blank. Prices are read from XBT_USDT and XBT_BTC again (BTCB2 kept only as a last resort), and the header links open the new markets.',
  es_ES:
    'NonKYC renombró el mercado (imágenes v3.2.1-k4): el 1 dic 2026 BTCB2/USDT y BTCB2/BTC pasaron a llamarse XBT/USDT y XBT/BTC y los nombres viejos dejaron de contestar, así que el precio en USD y la cifra «1 BTC =» en Poolsats se quedaban en blanco. Los precios vuelven a leerse de XBT_USDT y XBT_BTC (BTCB2 solo como último recurso) y los enlaces del cabecero abren los mercados nuevos.',
  de_DE:
    'NonKYC hat den Markt umbenannt (Images v3.2.1-k4): Am 1. Dez. 2026 wurden BTCB2/USDT und BTCB2/BTC zu XBT/USDT und XBT/BTC, die alten Namen antworten nicht mehr, daher blieben der USD-Preis und der Wert „1 BTC =“ in Poolsats leer. Die Preise kommen wieder von XBT_USDT und XBT_BTC (BTCB2 nur noch als letzter Ausweg), die Links in der Kopfzeile öffnen die neuen Märkte.',
  pl_PL:
    'NonKYC zmienił nazwę rynku (obrazy v3.2.1-k4): 1 grudnia 2026 BTCB2/USDT i BTCB2/BTC stały się XBT/USDT i XBT/BTC, a stare nazwy przestały odpowiadać, więc cena w USD i wartość „1 BTC =” w Poolsats były puste. Ceny znów pochodzą z XBT_USDT i XBT_BTC (BTCB2 tylko w ostateczności), a linki w nagłówku otwierają nowe rynki.',
  fr_FR:
    "NonKYC a renommé le marché (images v3.2.1-k4) : le 1er déc. 2026, BTCB2/USDT et BTCB2/BTC sont devenus XBT/USDT et XBT/BTC et les anciens noms ne répondent plus, donc le prix en USD et le chiffre « 1 BTC = » en Poolsats restaient vides. Les prix sont de nouveau lus sur XBT_USDT et XBT_BTC (BTCB2 seulement en dernier recours) et les liens de l'en-tête ouvrent les nouveaux marchés.",
}

export const current = VersionInfo.of({
  version: '3.2.1:3',
  releaseNotes: notes,
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
