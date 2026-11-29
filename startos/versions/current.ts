import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = {
  en_US:
    'Prices from NonKYC (images v3.2.1-k3): Neoxa is shutting down, so the USD price of BTCB2 (header, conversions, price history) and the "1 BTC =" Poolsats figure now come from NonKYC\'s BTCB2/USDT and BTCB2/BTC markets. Neoxa is only a fallback while it still answers.',
  es_ES:
    'Precios de NonKYC (imágenes v3.2.1-k3): Neoxa cierra, así que el precio en USD de BTCB2 (cabecero, conversiones, histórico) y la cifra «1 BTC =» en Poolsats salen ahora de los mercados BTCB2/USDT y BTCB2/BTC de NonKYC. Neoxa queda solo de reserva mientras siga contestando.',
  de_DE:
    'Preise von NonKYC (Images v3.2.1-k3): Neoxa wird eingestellt, daher kommen der USD-Preis von BTCB2 und der Wert „1 BTC =“ in Poolsats jetzt von den NonKYC-Märkten BTCB2/USDT und BTCB2/BTC. Neoxa dient nur noch als Ersatz, solange es antwortet.',
  pl_PL:
    'Ceny z NonKYC (obrazy v3.2.1-k3): Neoxa kończy działalność, więc cena BTCB2 w USD i wartość „1 BTC =” w Poolsats pochodzą teraz z rynków BTCB2/USDT i BTCB2/BTC na NonKYC. Neoxa jest tylko zapasowym źródłem, dopóki odpowiada.',
  fr_FR:
    "Prix depuis NonKYC (images v3.2.1-k3) : Neoxa ferme, donc le prix en USD du BTCB2 et le chiffre « 1 BTC = » en Poolsats viennent maintenant des marchés BTCB2/USDT et BTCB2/BTC de NonKYC. Neoxa ne sert plus que de secours tant qu'il répond.",
}

export const current = VersionInfo.of({
  version: '3.2.1:2',
  releaseNotes: notes,
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
