import useCartStore from '../../store/cartStore'

export default function CartItem({ item }) {
  const updateQty  = useCartStore(s => s.updateQty)
  const removeItem = useCartStore(s => s.removeItem)

  return (
    <div
      className="flex items-center gap-3 p-3 rounded-lg"
      style={{ background: 'rgba(212,175,55,0.05)', border: '1px solid rgba(212,175,55,0.12)' }}
    >
      {/* Icono perfume */}
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(212,175,55,0.1)' }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
          style={{ color: 'var(--gold-primary)' }}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M9.75 3h4.5M12 3v3m-3.75 0h7.5A2.25 2.25 0 0118 8.25v11.25A2.25 2.25 0 0115.75 21H8.25A2.25 2.25 0 016 19.5V8.25A2.25 2.25 0 018.25 6z" />
        </svg>
      </div>

      {/* Detalle */}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold truncate" style={{ color: 'var(--gold-primary)' }}>
          {item.brand}
        </p>
        <p className="text-sm font-medium truncate" style={{ color: 'var(--white-primary)' }}>
          {item.name}
        </p>
        <p className="text-xs" style={{ color: 'var(--white-dim)' }}>
          {item.size} · S/ {item.price}
        </p>
      </div>

      {/* Controles cantidad */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => updateQty(item.id, item.qty - 1)}
          className="w-6 h-6 rounded flex items-center justify-center text-sm font-bold transition-colors"
          style={{ background: 'rgba(212,175,55,0.1)', color: 'var(--gold-primary)' }}
        >
          −
        </button>
        <span className="w-5 text-center text-sm font-bold" style={{ color: 'var(--white-primary)' }}>
          {item.qty}
        </span>
        <button
          onClick={() => updateQty(item.id, item.qty + 1)}
          className="w-6 h-6 rounded flex items-center justify-center text-sm font-bold transition-colors"
          style={{ background: 'rgba(212,175,55,0.1)', color: 'var(--gold-primary)' }}
        >
          +
        </button>
      </div>

      {/* Subtotal + eliminar */}
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-bold" style={{ color: 'var(--gold-primary)' }}>
          S/ {(item.price * item.qty).toFixed(2)}
        </p>
        <button
          onClick={() => removeItem(item.id)}
          className="text-xs mt-0.5 transition-colors hover:text-red-400"
          style={{ color: 'var(--white-dim)' }}
        >
          Quitar
        </button>
      </div>
    </div>
  )
}
