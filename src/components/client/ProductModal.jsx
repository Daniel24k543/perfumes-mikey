import { useState, useEffect } from 'react'
import { categoryColor } from '../../utils/formatters'

const SIZES = ['3ml', '5ml', '10ml']

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(null)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const availableSizes = SIZES.filter(
    s => product.prices?.[s]?.available && product.prices[s].price > 0
  )

  const catColor = categoryColor(product.category)

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ background: 'rgba(5,5,10,0.75)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      {/* Ventana compacta */}
      <div
        className="relative w-full animate-fade-in-up"
        style={{
          maxWidth: '420px',
          background: 'var(--obsidian-deep)',
          border: '1px solid rgba(212,175,55,0.3)',
          borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(212,175,55,0.06)',
          overflow: 'hidden',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* ── Franja top: imagen + nombre ── */}
        <div
          className="flex gap-3 p-4"
          style={{
            background: 'linear-gradient(135deg, rgba(212,175,55,0.07) 0%, rgba(15,15,24,0.95) 100%)',
            borderBottom: '1px solid rgba(212,175,55,0.1)',
          }}
        >
          {/* Imagen pequeña */}
          <div
            className="flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center"
            style={{
              background: 'rgba(212,175,55,0.06)',
              border: '1px solid rgba(212,175,55,0.15)',
            }}
          >
            {product.image_url && !imgError ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="w-12 h-12 object-contain"
                onError={() => setImgError(true)}
              />
            ) : (
              <svg className="w-7 h-7 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                style={{ color: 'var(--gold-primary)' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                  d="M9.75 3h4.5M12 3v3m-3.75 0h7.5A2.25 2.25 0 0118 8.25v11.25A2.25 2.25 0 0115.75 21H8.25A2.25 2.25 0 016 19.5V8.25A2.25 2.25 0 018.25 6z" />
              </svg>
            )}
          </div>

          {/* Nombre + marca */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className={`text-xs font-bold uppercase tracking-wider ${catColor}`}>
                {product.brand}
              </span>
              {product.featured && (
                <span
                  className="text-xs font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: 'var(--gold-primary)', color: 'var(--obsidian-black)' }}
                >
                  ★
                </span>
              )}
            </div>
            <h2
              className="font-black leading-tight truncate"
              style={{ color: 'var(--white-primary)', fontSize: '1rem' }}
            >
              {product.name}
            </h2>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="badge-accord" style={{ fontSize: '0.65rem', padding: '1px 6px' }}>
                {product.category}
              </span>
              {product.gender && (
                <span className="badge-accord" style={{ fontSize: '0.65rem', padding: '1px 6px' }}>
                  {product.gender}
                </span>
              )}
              {!product.stock && (
                <span className="badge-agotado" style={{ fontSize: '0.65rem', padding: '1px 6px' }}>
                  Agotado
                </span>
              )}
            </div>
          </div>

          {/* Boton cerrar */}
          <button
            onClick={onClose}
            className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center self-start text-xs transition-all"
            style={{
              background: 'rgba(255,255,255,0.08)',
              color: 'var(--white-dim)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            ✕
          </button>
        </div>

        {/* ── Notas olfativas ── */}
        {product.main_accords?.length > 0 && (
          <div className="px-4 pt-3 pb-2">
            <p
              className="text-xs font-bold uppercase tracking-widest mb-2"
              style={{ color: 'var(--gold-dim)' }}
            >
              Notas
            </p>
            <div className="flex flex-wrap gap-1.5">
              {product.main_accords.map(a => (
                <span key={a} className="badge-accord">{a}</span>
              ))}
            </div>
          </div>
        )}

        {/* ── Descripcion (si hay) ── */}
        {product.description && (
          <div className="px-4 pb-2">
            <p
              className="text-xs leading-relaxed"
              style={{ color: 'var(--white-dim)', opacity: 0.75 }}
            >
              {product.description}
            </p>
          </div>
        )}

        {/* ── Selector de presentaciones ── */}
        <div className="px-4 pb-3">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-2"
            style={{ color: 'var(--gold-dim)' }}
          >
            Presentacion
          </p>
          <div className="grid grid-cols-3 gap-2">
            {availableSizes.map(size => {
              const isSelected = selectedSize === size
              const sprays = { '3ml': '~30', '5ml': '~50', '10ml': '~100' }[size]
              return (
                <button
                  key={size}
                  onClick={() => setSelectedSize(isSelected ? null : size)}
                  className="relative rounded-xl p-2.5 text-center transition-all"
                  style={{
                    background: isSelected ? 'rgba(212,175,55,0.15)' : 'rgba(212,175,55,0.04)',
                    border: isSelected ? '1.5px solid var(--gold-primary)' : '1px solid rgba(212,175,55,0.15)',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                    boxShadow: isSelected ? '0 2px 12px rgba(212,175,55,0.25)' : 'none',
                  }}
                >
                  {isSelected && (
                    <span
                      className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full flex items-center justify-center"
                      style={{ background: 'var(--gold-primary)', color: 'var(--obsidian-black)', fontSize: '0.55rem', fontWeight: 900 }}
                    >
                      ✓
                    </span>
                  )}
                  <p
                    className="font-black text-sm"
                    style={{ color: isSelected ? 'var(--gold-primary)' : 'var(--gold-dim)' }}
                  >
                    {size}
                  </p>
                  <p
                    className="font-bold text-xs mt-0.5"
                    style={{ color: 'var(--white-primary)' }}
                  >
                    S/ {product.prices[size].price}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--white-dim)', opacity: 0.6 }}>
                    {sprays} sprays
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Boton agregar ── */}
        <div
          className="px-4 pb-4"
          style={{ borderTop: '1px solid rgba(212,175,55,0.08)', paddingTop: '12px' }}
        >
          <button
            className="w-full py-3 font-bold text-xs rounded-xl transition-all uppercase tracking-widest"
            disabled={!selectedSize || !product.stock}
            onClick={() => selectedSize && product.stock && onAddToCart(product, selectedSize)}
            style={{
              background: (!selectedSize || !product.stock)
                ? 'rgba(212,175,55,0.1)'
                : 'linear-gradient(135deg, var(--gold-primary), var(--gold-light))',
              color: (!selectedSize || !product.stock)
                ? 'rgba(212,175,55,0.35)'
                : 'var(--obsidian-black)',
              cursor: (!selectedSize || !product.stock) ? 'not-allowed' : 'pointer',
              letterSpacing: '0.08em',
            }}
          >
            {!product.stock
              ? 'Agotado'
              : !selectedSize
              ? 'Elige una presentacion'
              : `Agregar al carrito  S/ ${product.prices[selectedSize].price}`}
          </button>
        </div>
      </div>
    </div>
  )
}