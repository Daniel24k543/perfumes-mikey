import { useState, useEffect } from 'react'
import useCartStore from '../../store/cartStore'
import CartItem from './CartItem'
import OrderTicket from './OrderTicket'

export default function Cart({ isOpen, onClose }) {
  const items      = useCartStore(s => s.items)
  const totalPrice = useCartStore(s => s.totalPrice())
  const clearCart  = useCartStore(s => s.clearCart)
  const [ticketOpen, setTicketOpen] = useState(false)

  // Cerrar con Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    if (isOpen) window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          style={{ background: 'rgba(10,10,15,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        />
      )}

      {/* Drawer lateral derecho */}
      <aside
        className="fixed top-0 right-0 h-full z-50 flex flex-col w-full max-w-sm transition-transform duration-300"
        style={{
          background: 'var(--obsidian-surface)',
          borderLeft: '1px solid rgba(212,175,55,0.2)',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between p-5"
          style={{ borderBottom: '1px solid rgba(212,175,55,0.15)' }}
        >
          <div>
            <h2 className="font-black text-lg" style={{ color: 'var(--gold-primary)' }}>
              Mi Carrito
            </h2>
            <p className="text-xs" style={{ color: 'var(--white-dim)' }}>
              {items.length === 0
                ? 'Tu carrito está vacío'
                : `${items.reduce((a, i) => a + i.qty, 0)} ${items.reduce((a, i) => a + i.qty, 0) === 1 ? 'ítem' : 'ítems'}`}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
            style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--white-dim)' }}
          >
            ✕
          </button>
        </div>

        {/* Lista de items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 opacity-60">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                style={{ color: 'var(--gold-dim)' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="text-sm" style={{ color: 'var(--white-dim)' }}>
                Agrega fragancias al carrito
              </p>
            </div>
          ) : (
            items.map(item => <CartItem key={item.id} item={item} />)
          )}
        </div>

        {/* Footer con total y acciones */}
        {items.length > 0 && (
          <div
            className="p-5 space-y-3"
            style={{ borderTop: '1px solid rgba(212,175,55,0.15)' }}
          >
            <div className="flex justify-between items-center">
              <span className="font-semibold" style={{ color: 'var(--white-dim)' }}>Subtotal</span>
              <span className="font-black text-xl" style={{ color: 'var(--gold-primary)' }}>
                S/ {totalPrice.toFixed(2)}
              </span>
            </div>

            <button
              className="btn-gold w-full py-3 text-sm"
              onClick={() => { setTicketOpen(true); onClose() }}
            >
              Finalizar Pedido ✓
            </button>

            <button
              className="btn-outline-gold w-full py-2.5 text-xs"
              onClick={clearCart}
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </aside>

      {/* Ticket modal */}
      {ticketOpen && (
        <OrderTicket onClose={() => setTicketOpen(false)} />
      )}
    </>
  )
}
