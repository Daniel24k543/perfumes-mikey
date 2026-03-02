import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import StockManager from './StockManager'
import LoadingSpinner from '../shared/LoadingSpinner'
import { useOrdersRealtime } from '../../hooks/useRealtime'

export default function SupervisorDashboard() {
  const { profile, signOut } = useAuth()
  const [tab, setTab] = useState('stock')          // 'stock' | 'orders'
  const [orders, setOrders]   = useState([])
  const [loadingOrders, setLoadingOrders] = useState(false)

  const fetchOrders = useCallback(async () => {
    setLoadingOrders(true)
    const { data } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100)
    setOrders(data ?? [])
    setLoadingOrders(false)
  }, [])

  useEffect(() => {
    if (tab === 'orders') fetchOrders()
  }, [tab, fetchOrders])

  useOrdersRealtime(useCallback(() => {
    if (tab === 'orders') fetchOrders()
  }, [tab, fetchOrders]))

  const updateOrderStatus = async (id, status) => {
    await supabase.from('orders').update({ status }).eq('id', id)
    fetchOrders()
  }

  const statusColors = {
    pending:   '#FBBF24',
    confirmed: '#34D399',
    delivered: '#60A5FA',
    cancelled: '#FF4757',
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--obsidian-black)' }}>
      {/* Header */}
      <header
        className="sticky top-0 z-40 px-6 py-4 flex items-center justify-between"
        style={{
          background: 'rgba(15,15,24,0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(212,175,55,0.2)',
        }}
      >
        <div>
          <h1 className="font-black text-xl" style={{ color: 'var(--gold-primary)' }}>
            Panel Supervisor
          </h1>
          <p className="text-xs" style={{ color: 'var(--white-dim)' }}>
            {profile?.full_name ?? 'Supervisor'} · Perfumes Miky
          </p>
        </div>
        <div className="flex gap-3">
          <a href="/" className="btn-outline-gold text-xs py-2 px-4">Ver tienda</a>
          <button onClick={signOut} className="btn-outline-gold text-xs py-2 px-4">Salir</button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-1 mb-6 p-1 rounded-xl w-fit"
          style={{ background: 'var(--obsidian-card)' }}>
          {[
            { key: 'stock',  label: '📦 Gestionar Stock' },
            { key: 'orders', label: '📋 Pedidos' },
          ].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all ${tab === t.key ? 'btn-gold' : ''}`}
              style={tab !== t.key ? { color: 'var(--white-dim)' } : {}}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'stock' && <StockManager />}

        {tab === 'orders' && (
          loadingOrders ? <LoadingSpinner label="Cargando pedidos..." /> :
          orders.length === 0 ? (
            <div className="text-center py-16" style={{ color: 'var(--white-dim)' }}>
              No hay pedidos aún.
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map(order => (
                <div key={order.id} className="glass-card p-5">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <p className="font-bold" style={{ color: 'var(--white-primary)' }}>
                        {order.customer_name || 'Cliente anónimo'}
                      </p>
                      {order.customer_phone && (
                        <p className="text-xs mt-0.5" style={{ color: 'var(--white-dim)' }}>
                          📱 {order.customer_phone}
                        </p>
                      )}
                      <p className="text-xs font-mono mt-1" style={{ color: 'var(--obsidian-border)' }}>
                        {order.id.slice(0,8)}… · {new Date(order.created_at).toLocaleDateString('es-PE')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-xl" style={{ color: 'var(--gold-primary)' }}>
                        S/ {Number(order.total).toFixed(2)}
                      </p>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full capitalize"
                        style={{
                          background: `${statusColors[order.status]}20`,
                          color: statusColors[order.status],
                        }}>
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Items del pedido */}
                  <div className="space-y-1 mb-3 text-xs" style={{ color: 'var(--white-dim)' }}>
                    {Array.isArray(order.items) && order.items.map((item, i) => (
                      <div key={i} className="flex justify-between">
                        <span>{item.brand} – {item.name} ({item.size}) ×{item.qty}</span>
                        <span style={{ color: 'var(--gold-primary)' }}>S/ {(item.price * item.qty).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Cambio de estado */}
                  <div className="flex gap-2 flex-wrap">
                    {['pending','confirmed','delivered','cancelled'].map(s => (
                      <button
                        key={s}
                        onClick={() => updateOrderStatus(order.id, s)}
                        disabled={order.status === s}
                        className={`text-xs px-3 py-1.5 rounded-lg font-semibold capitalize transition-all disabled:opacity-30`}
                        style={{
                          background: order.status === s ? `${statusColors[s]}25` : 'rgba(255,255,255,0.04)',
                          color: statusColors[s],
                          border: `1px solid ${statusColors[s]}40`,
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  )
}
