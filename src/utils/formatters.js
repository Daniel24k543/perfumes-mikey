/** Formatea un número como precio en Soles */
export const formatPrice = (amount) =>
  `S/ ${Number(amount).toFixed(2)}`

/** Formatea una fecha ISO a texto legible en español */
export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('es-PE', {
    day: '2-digit', month: 'long', year: 'numeric',
  })

/** Genera un ID de pedido amigable */
export const generateOrderId = () =>
  `PM-${Date.now().toString(36).toUpperCase()}`

/** Devuelve el color de texto según categoría */
export const categoryColor = (cat) => {
  const map = {
    'Diseñador': 'text-blue-400',
    'Autor':     'text-purple-400',
    'Árabe':     'text-amber-400',
    'Oriental':  'text-orange-400',
  }
  return map[cat] ?? 'text-gray-400'
}
