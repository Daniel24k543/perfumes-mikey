import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * Cada item del carrito tiene la forma:
 * {
 *   id: string (productId + "_" + size)
 *   productId: string
 *   brand: string
 *   name: string
 *   size: "3ml" | "5ml" | "10ml"
 *   price: number
 *   qty: number
 * }
 */
const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      /* ── Agregar o incrementar ── */
      addItem: (product, size) => {
        const price = product.prices[size]?.price ?? 0
        if (!price) return                            // precio 0 = no disponible
        const key = `${product.id}_${size}`
        const items = get().items
        const existing = items.find(i => i.id === key)

        if (existing) {
          set({ items: items.map(i =>
            i.id === key ? { ...i, qty: i.qty + 1 } : i
          )})
        } else {
          set({ items: [...items, {
            id: key,
            productId: product.id,
            brand: product.brand,
            name: product.name,
            size,
            price,
            qty: 1,
          }]})
        }
      },

      /* ── Modificar cantidad ── */
      updateQty: (id, qty) => {
        if (qty < 1) return get().removeItem(id)
        set({ items: get().items.map(i => i.id === id ? { ...i, qty } : i) })
      },

      /* ── Eliminar item ── */
      removeItem: (id) => {
        set({ items: get().items.filter(i => i.id !== id) })
      },

      /* ── Vaciar carrito ── */
      clearCart: () => set({ items: [] }),

      /* ── Número total de unidades ── */
      totalItems: () => get().items.reduce((acc, i) => acc + i.qty, 0),

      /* ── Total en S/ ── */
      totalPrice: () => get().items.reduce((acc, i) => acc + i.price * i.qty, 0),
    }),
    {
      name: 'perfumes-miky-cart',   // clave en localStorage
    }
  )
)

export default useCartStore
