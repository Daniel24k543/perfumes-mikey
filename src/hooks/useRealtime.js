import { useEffect } from 'react'
import { supabase } from '../lib/supabase'

/**
 * Hook de suscripción realtime a la tabla products.
 * Cada vez que un producto cambia (UPDATE/INSERT/DELETE),
 * llama a onUpdate(newRecord, eventType).
 */
export function useProductsRealtime(onUpdate) {
  useEffect(() => {
    const channel = supabase
      .channel('products-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        (payload) => {
          onUpdate(payload.new, payload.eventType)
        }
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [onUpdate])
}

/**
 * Hook de suscripción realtime a la tabla orders.
 */
export function useOrdersRealtime(onUpdate) {
  useEffect(() => {
    const channel = supabase
      .channel('orders-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        (payload) => {
          onUpdate(payload.new, payload.eventType)
        }
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [onUpdate])
}
