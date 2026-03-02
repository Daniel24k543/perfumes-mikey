import { useState } from 'react'
import useCartStore from '../../store/cartStore'
import { buildWhatsAppLink, buildTelegramLink } from '../../utils/whatsapp'
import { generateOrderId, formatDate } from '../../utils/formatters'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'

export default function OrderTicket({ onClose }) {
  const items     = useCartStore(s => s.items)
  const total     = useCartStore(s => s.totalPrice())
  const clearCart = useCartStore(s => s.clearCart)
  const { user }  = useAuth()

  const [customerName,  setCustomerName]  = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [saving, setSaving] = useState(false)
  const [orderId] = useState(generateOrderId())

  const saveOrder = async (channel) => {
    setSaving(true)
    await supabase.from('orders').insert([{
      user_id:       user?.id ?? null,
      customer_name: customerName,
      customer_phone: customerPhone,
      items,
      subtotal: total,
      total,
      channel,
      status: 'pending',
    }]).select()
    setSaving(false)
  }

  const handleWhatsApp = async () => {
    await saveOrder('whatsapp')
    window.open(buildWhatsAppLink(items, total), '_blank')
    clearCart()
    onClose()
  }

  const handleTelegram = async () => {
    await saveOrder('telegram')
    window.open(buildTelegramLink(items, total), '_blank')
    clearCart()
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ background: 'rgba(10,10,15,0.9)', backdropFilter: 'blur(8px)' }}
    >
      <div
        className="glass-card w-full max-w-md animate-fade-in-up overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="p-5 flex items-center justify-between"
          style={{ borderBottom: '1px solid rgba(212,175,55,0.15)' }}
        >
          <div>
            <h3 className="font-black text-lg" style={{ color: 'var(--gold-primary)' }}>
              Ticket de Pedido
            </h3>
            <p className="text-xs" style={{ color: 'var(--white-dim)' }}>
              {orderId} · {formatDate(new Date().toISOString())}
            </p>
          </div>
          <button onClick={onClose} style={{ color: 'var(--white-dim)' }}>✕</button>
        </div>

        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Datos del cliente */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--white-dim)' }}>
              Tus datos (opcional)
            </p>
            <input
              className="input-obsidian text-sm"
              placeholder="Tu nombre"
              value={customerName}
              onChange={e => setCustomerName(e.target.value)}
            />
            <input
              className="input-obsidian text-sm"
              placeholder="WhatsApp / Teléfono"
              value={customerPhone}
              onChange={e => setCustomerPhone(e.target.value)}
            />
          </div>

          {/* Resumen de items */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--white-dim)' }}>
              Detalle del pedido
            </p>
            <div className="space-y-2">
              {items.map(item => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-sm"
                >
                  <span style={{ color: 'var(--white-dim)' }}>
                    {item.brand} – {item.name} ({item.size}) ×{item.qty}
                  </span>
                  <span className="font-bold" style={{ color: 'var(--gold-primary)' }}>
                    S/ {(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Divider + total */}
          <div
            className="pt-3"
            style={{ borderTop: '1px solid rgba(212,175,55,0.2)' }}
          >
            <div className="flex justify-between items-center">
              <span className="font-bold text-lg" style={{ color: 'var(--white-primary)' }}>TOTAL</span>
              <span
                className="font-black text-2xl gold-gradient"
              >
                S/ {total.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Botones de envío */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleWhatsApp}
              disabled={saving}
              className="flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all"
              style={{
                background: 'linear-gradient(135deg, #25D366, #128C7E)',
                color: '#fff',
              }}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.521 5.857L.057 23.882l6.198-1.628A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.908 0-3.688-.504-5.223-1.383l-.374-.222-3.876 1.019 1.036-3.787-.243-.39A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              WhatsApp
            </button>

            <button
              onClick={handleTelegram}
              disabled={saving}
              className="flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all"
              style={{
                background: 'linear-gradient(135deg, #2AABEE, #229ED9)',
                color: '#fff',
              }}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              Telegram
            </button>
          </div>

          <p className="text-center text-xs" style={{ color: 'var(--white-dim)' }}>
            Al hacer clic se abrirá la app con tu pedido listo para enviar
          </p>
        </div>
      </div>
    </div>
  )
}
