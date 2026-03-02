/**
 * Genera el enlace de WhatsApp con el detalle del carrito.
 * @param {Array}  items   - Array de items del carrito
 * @param {number} total   - Total en S/
 * @returns {string} URL de wa.me con mensaje codificado
 */
export function buildWhatsAppLink(items, total) {
  const phone = import.meta.env.VITE_WHATSAPP_NUMBER ?? '51999999999'

  const lines = items.map(item =>
    `• ${item.brand} – ${item.name} (${item.size}) x${item.qty} = S/ ${(item.price * item.qty).toFixed(2)}`
  )

  const message = [
    '🌟 *PEDIDO — Perfumes Miky* 🌟',
    '─────────────────────────',
    ...lines,
    '─────────────────────────',
    `💰 *TOTAL: S/ ${total.toFixed(2)}*`,
    '',
    '📦 Por favor confirma disponibilidad y forma de entrega.',
  ].join('\n')

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

/**
 * Genera el enlace de Telegram con el detalle del carrito.
 */
export function buildTelegramLink(items, total) {
  const username = import.meta.env.VITE_TELEGRAM_USERNAME ?? 'perfumesmiky'

  const lines = items.map(item =>
    `• ${item.brand} – ${item.name} (${item.size}) x${item.qty} = S/ ${(item.price * item.qty).toFixed(2)}`
  )

  const message = [
    '🌟 PEDIDO — Perfumes Miky 🌟',
    '─────────────────────────',
    ...lines,
    '─────────────────────────',
    `💰 TOTAL: S/ ${total.toFixed(2)}`,
    '',
    'Por favor confirma disponibilidad y forma de entrega.',
  ].join('\n')

  return `https://t.me/${username}?text=${encodeURIComponent(message)}`
}
