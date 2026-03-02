import { useState, useEffect, useCallback } from 'react'
import { useProducts } from '../../hooks/useProducts'
import { useProductAdmin } from '../../hooks/useProducts'
import { useProductsRealtime } from '../../hooks/useRealtime'
import { useAuth } from '../../context/AuthContext'
import LoadingSpinner from '../shared/LoadingSpinner'

export default function StockManager() {
  const { products, loading, refetch } = useProducts({ onlyInStock: false })
  const { updateStock } = useProductAdmin()
  const [saving, setSaving] = useState(null)

  useProductsRealtime(useCallback(() => refetch(), [refetch]))

  const handleStockChange = async (product, newQty) => {
    setSaving(product.id)
    await updateStock(product.id, Number(newQty))
    setSaving(null)
    refetch()
  }

  if (loading) return <LoadingSpinner label="Cargando productos..." />

  return (
    <div className="space-y-3">
      {products.map(p => (
        <div
          key={p.id}
          className="glass-card p-4 flex items-center gap-4"
          style={{
            borderColor: p.stock ? 'rgba(212,175,55,0.18)' : 'rgba(255,71,87,0.3)',
          }}
        >
          {/* Info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold" style={{ color: 'var(--gold-primary)' }}>
              {p.brand}
            </p>
            <p className="text-base font-black leading-tight truncate" style={{ color: 'var(--white-primary)' }}>
              {p.name}
            </p>
            <div className="flex gap-2 mt-1">
              <span className="badge-accord">{p.category}</span>
              {p.gender && <span className="badge-accord">{p.gender}</span>}
            </div>
          </div>

          {/* Precios */}
          <div className="hidden md:flex gap-2">
            {['3ml','5ml','10ml'].map(size => (
              p.prices?.[size]?.available ? (
                <span key={size} className="text-xs px-2 py-1 rounded"
                  style={{ background: 'rgba(212,175,55,0.08)', color: 'var(--gold-light)' }}>
                  {size}: S/{p.prices[size].price}
                </span>
              ) : null
            ))}
          </div>

          {/* Control de stock */}
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--white-dim)' }}>
              Stock
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleStockChange(p, Math.max(0, p.stock_qty - 1))}
                disabled={saving === p.id || p.stock_qty === 0}
                className="w-7 h-7 rounded-md flex items-center justify-center font-bold text-sm transition-colors disabled:opacity-30"
                style={{ background: 'rgba(255,71,87,0.15)', color: 'var(--danger)' }}
              >
                −
              </button>
              <input
                type="number"
                min={0}
                value={p.stock_qty}
                onChange={e => handleStockChange(p, e.target.value)}
                className="w-16 text-center font-bold rounded-lg text-sm py-1.5"
                style={{
                  background: 'var(--obsidian-card)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  color: 'var(--gold-primary)',
                }}
              />
              <button
                onClick={() => handleStockChange(p, p.stock_qty + 1)}
                disabled={saving === p.id}
                className="w-7 h-7 rounded-md flex items-center justify-center font-bold text-sm transition-colors disabled:opacity-30"
                style={{ background: 'rgba(52,211,153,0.15)', color: '#34D399' }}
              >
                +
              </button>
            </div>
            {saving === p.id && (
              <span className="text-xs" style={{ color: 'var(--white-dim)' }}>Guardando…</span>
            )}
          </div>

          {/* Indicador */}
          <div className="w-20 text-center flex-shrink-0">
            {p.stock ? (
              <span className="text-xs font-bold px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(52,211,153,0.12)', color: '#34D399' }}>
                Disponible
              </span>
            ) : (
              <span className="badge-agotado">Agotado</span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
