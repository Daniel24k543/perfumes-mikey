import { useState } from 'react'
import { useProductAdmin } from '../../hooks/useProducts'
import { categoryColor, formatPrice } from '../../utils/formatters'

export default function ProductTable({ products, onEdit, onDeleted }) {
  const { deleteProduct, deleting } = useProductAdmin()
  const [deletingId, setDeletingId] = useState(null)

  const handleDelete = async (product) => {
    if (!confirm(`¿Eliminar "${product.brand} – ${product.name}"?`)) return
    setDeletingId(product.id)
    await deleteProduct(product.id)
    setDeletingId(null)
    onDeleted(product.id)
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16" style={{ color: 'var(--white-dim)' }}>
        No hay productos. Crea el primero.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl" style={{ border: '1px solid rgba(212,175,55,0.15)' }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ background: 'rgba(212,175,55,0.06)', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
            {['Marca', 'Nombre', 'Categoría', 'Stock', '3ml', '5ml', '10ml', 'Acciones'].map(h => (
              <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--white-dim)' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr
              key={p.id}
              className="border-b transition-colors"
              style={{
                borderColor: 'rgba(212,175,55,0.08)',
                background: p.stock ? 'transparent' : 'rgba(255,71,87,0.03)',
              }}
            >
              <td className="px-4 py-3">
                <span className={`font-semibold ${categoryColor(p.category)}`}>{p.brand}</span>
              </td>
              <td className="px-4 py-3 font-medium" style={{ color: 'var(--white-primary)' }}>
                {p.name}
                {p.featured && <span className="ml-2 text-xs" style={{ color: 'var(--gold-primary)' }}>★</span>}
              </td>
              <td className="px-4 py-3">
                <span className={`text-xs ${categoryColor(p.category)}`}>{p.category}</span>
              </td>
              <td className="px-4 py-3">
                {p.stock ? (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(52,211,153,0.15)', color: '#34D399' }}>
                    {p.stock_qty} uds
                  </span>
                ) : (
                  <span className="badge-agotado">Agotado</span>
                )}
              </td>
              {['3ml','5ml','10ml'].map(size => (
                <td key={size} className="px-4 py-3 text-xs" style={{ color: 'var(--white-dim)' }}>
                  {p.prices?.[size]?.available
                    ? <span style={{ color: 'var(--gold-primary)' }}>S/ {p.prices[size].price}</span>
                    : <span style={{ color: 'var(--obsidian-border)' }}>—</span>
                  }
                </td>
              ))}
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(p)}
                    className="text-xs px-3 py-1.5 rounded-lg transition-colors font-medium"
                    style={{
                      background: 'rgba(212,175,55,0.1)',
                      color: 'var(--gold-primary)',
                      border: '1px solid rgba(212,175,55,0.2)',
                    }}
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(p)}
                    disabled={deletingId === p.id}
                    className="text-xs px-3 py-1.5 rounded-lg transition-colors font-medium disabled:opacity-50"
                    style={{
                      background: 'rgba(255,71,87,0.08)',
                      color: 'var(--danger)',
                      border: '1px solid rgba(255,71,87,0.2)',
                    }}
                  >
                    {deletingId === p.id ? '...' : 'Eliminar'}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
