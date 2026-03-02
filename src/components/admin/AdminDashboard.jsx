import { useState, useEffect, useCallback } from 'react'
import { useProducts } from '../../hooks/useProducts'
import { useProductsRealtime } from '../../hooks/useRealtime'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../lib/supabase'
import MetricsPanel from './MetricsPanel'
import ProductTable from './ProductTable'
import ProductForm from './ProductForm'
import LoadingSpinner from '../shared/LoadingSpinner'

export default function AdminDashboard() {
  const { profile, signOut }  = useAuth()
  const { products, loading, refetch } = useProducts({ onlyInStock: false })
  const [editingProduct, setEditingProduct] = useState(null)
  const [showForm, setShowForm]             = useState(false)
  const [tab, setTab] = useState('products')  // 'products' | 'orders'

  // Actualización en tiempo real
  useProductsRealtime(useCallback(() => refetch(), [refetch]))

  const handleSaved = (saved) => {
    setShowForm(false)
    setEditingProduct(null)
    refetch()
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleDeleted = (id) => refetch()

  if (loading) return <LoadingSpinner label="Cargando panel..." />

  return (
    <div className="min-h-screen" style={{ background: 'var(--obsidian-black)' }}>
      {/* Header del panel */}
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
            Panel Admin
          </h1>
          <p className="text-xs" style={{ color: 'var(--white-dim)' }}>
            {profile?.full_name ?? 'Administrador'} · Perfumes Miky
          </p>
        </div>
        <div className="flex gap-3">
          <a href="/" className="btn-outline-gold text-xs py-2 px-4">
            Ver tienda
          </a>
          <button onClick={signOut} className="btn-outline-gold text-xs py-2 px-4">
            Salir
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Métricas */}
        <MetricsPanel products={products} />

        {/* Tabs */}
        <div className="flex gap-1 mb-6 p-1 rounded-xl w-fit"
          style={{ background: 'var(--obsidian-card)' }}>
          {[
            { key: 'products', label: 'Productos' },
            { key: 'orders',   label: 'Pedidos' },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all ${
                tab === t.key ? 'btn-gold' : ''
              }`}
              style={tab !== t.key ? { color: 'var(--white-dim)' } : {}}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'products' && (
          <>
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm" style={{ color: 'var(--white-dim)' }}>
                {products.length} productos en el catálogo
              </p>
              <button
                className="btn-gold text-xs py-2.5 px-5"
                onClick={() => { setEditingProduct(null); setShowForm(true) }}
              >
                + Nuevo Producto
              </button>
            </div>

            {/* Formulario modal */}
            {showForm && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                style={{ background: 'rgba(10,10,15,0.9)', backdropFilter: 'blur(8px)' }}
              >
                <div className="glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in-up">
                  <div className="flex items-center justify-between p-6 pb-0">
                    <h2 className="font-black text-lg" style={{ color: 'var(--gold-primary)' }}>
                      {editingProduct ? 'Editar producto' : 'Nuevo producto'}
                    </h2>
                    <button
                      onClick={() => { setShowForm(false); setEditingProduct(null) }}
                      style={{ color: 'var(--white-dim)' }}
                    >✕</button>
                  </div>
                  <ProductForm
                    product={editingProduct}
                    onSaved={handleSaved}
                    onCancel={() => { setShowForm(false); setEditingProduct(null) }}
                  />
                </div>
              </div>
            )}

            <ProductTable
              products={products}
              onEdit={handleEdit}
              onDeleted={handleDeleted}
            />
          </>
        )}

        {tab === 'orders' && (
          <OrdersTable />
        )}
      </div>
    </div>
  )
}

/* ── Tabla de pedidos inline ── */
function OrdersTable() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('orders').select('*').order('created_at', { ascending: false })
      .then(({ data }) => { setOrders(data ?? []); setLoading(false) })
  }, [])

  if (loading) return <LoadingSpinner label="Cargando pedidos..." />

  if (!orders.length) return (
    <div className="text-center py-16" style={{ color: 'var(--white-dim)' }}>
      No hay pedidos aún.
    </div>
  )

  const statusColors = {
    pending:   '#FBBF24',
    confirmed: '#34D399',
    delivered: '#60A5FA',
    cancelled: '#FF4757',
  }

  return (
    <div className="overflow-x-auto rounded-xl" style={{ border: '1px solid rgba(212,175,55,0.15)' }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ background: 'rgba(212,175,55,0.06)', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
            {['ID','Cliente','Ítems', 'Total','Canal','Estado','Fecha'].map(h => (
              <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--white-dim)' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} className="border-b" style={{ borderColor: 'rgba(212,175,55,0.08)' }}>
              <td className="px-4 py-3 text-xs font-mono" style={{ color: 'var(--white-dim)' }}>
                {o.id.slice(0,8)}…
              </td>
              <td className="px-4 py-3" style={{ color: 'var(--white-primary)' }}>
                {o.customer_name || '—'}
              </td>
              <td className="px-4 py-3" style={{ color: 'var(--white-dim)' }}>
                {Array.isArray(o.items) ? o.items.length : 0} ítem(s)
              </td>
              <td className="px-4 py-3 font-bold" style={{ color: 'var(--gold-primary)' }}>
                S/ {Number(o.total).toFixed(2)}
              </td>
              <td className="px-4 py-3 capitalize" style={{ color: 'var(--white-dim)' }}>
                {o.channel}
              </td>
              <td className="px-4 py-3">
                <span className="text-xs font-bold px-2 py-1 rounded-full capitalize"
                  style={{
                    background: `${statusColors[o.status]}20`,
                    color: statusColors[o.status],
                  }}>
                  {o.status}
                </span>
              </td>
              <td className="px-4 py-3 text-xs" style={{ color: 'var(--white-dim)' }}>
                {new Date(o.created_at).toLocaleDateString('es-PE')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
