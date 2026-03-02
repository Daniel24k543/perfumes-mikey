import { useState } from 'react'
import useCartStore from '../../store/cartStore'
import ProductModal from './ProductModal'
import { categoryColor } from '../../utils/formatters'

const SIZES = ['3ml', '5ml', '10ml']

export default function ProductCard({ product }) {
  const addItem = useCartStore(s => s.addItem)
  const [selectedSize, setSelectedSize] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAddToCart = (e) => {
    e.stopPropagation()
    if (!selectedSize) return
    addItem(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const availableSizes = SIZES.filter(
    s => product.prices?.[s]?.available && product.prices[s].price > 0
  )

  return (
    <>
      <article
        className="glass-card cursor-pointer relative overflow-hidden"
        onClick={() => setModalOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && setModalOpen(true)}
      >
        {/* Badge "Featured" */}
        {product.featured && (
          <div
            className="absolute top-3 right-3 text-xs font-bold px-2 py-0.5 rounded-full z-10"
            style={{ background: 'var(--gold-primary)', color: 'var(--obsidian-black)' }}
          >
            ★ PREMIUM
          </div>
        )}

        {/* Badge Agotado */}
        {!product.stock && (
          <div className="absolute inset-0 flex items-center justify-center z-10 rounded-xl"
            style={{ background: 'rgba(10,10,15,0.75)', backdropFilter: 'blur(4px)' }}>
            <span className="badge-agotado text-base px-4 py-1.5">Agotado</span>
          </div>
        )}

        {/* Imagen / placeholder */}
        <div
          className="h-44 flex flex-col items-center justify-center relative"
          style={{
            background: 'linear-gradient(160deg, rgba(212,175,55,0.06) 0%, rgba(26,26,42,0.9) 100%)',
            borderBottom: '1px solid rgba(212,175,55,0.1)',
          }}
        >
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={`${product.brand} ${product.name}`}
              className="h-36 object-contain"
              loading="lazy"
            />
          ) : (
            <div className="flex flex-col items-center opacity-40">
              <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                style={{ color: 'var(--gold-primary)' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                  d="M9.75 3h4.5M12 3v3m-3.75 0h7.5A2.25 2.25 0 0118 8.25v11.25A2.25 2.25 0 0115.75 21H8.25A2.25 2.25 0 016 19.5V8.25A2.25 2.25 0 018.25 6z" />
              </svg>
              <span className="text-xs mt-1" style={{ color: 'var(--gold-dim)' }}>Decant</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4 space-y-2">
          {/* Marca + categoría */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-xs font-semibold uppercase tracking-wider ${categoryColor(product.category)}`}
            >
              {product.brand}
            </span>
            <span className={`text-xs ${categoryColor(product.category)} opacity-60`}>
              {product.category}
            </span>
          </div>

          {/* Nombre */}
          <h3 className="font-bold text-base leading-tight" style={{ color: 'var(--white-primary)' }}>
            {product.name}
          </h3>

          {/* Accords */}
          {product.main_accords?.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {product.main_accords.slice(0, 3).map(a => (
                <span key={a} className="badge-accord">{a}</span>
              ))}
            </div>
          )}

          {/* Selector de tamaño */}
          <div
            className="grid gap-1.5 pt-2"
            style={{ gridTemplateColumns: `repeat(${availableSizes.length}, 1fr)` }}
            onClick={e => e.stopPropagation()}
          >
            {availableSizes.map(size => (
              <button
                key={size}
                className={`price-pill ${selectedSize === size ? 'active' : ''}`}
                onClick={() => setSelectedSize(selectedSize === size ? null : size)}
              >
                <div className="text-xs font-bold" style={{ color: 'var(--gold-primary)' }}>
                  {size}
                </div>
                <div className="text-xs" style={{ color: 'var(--white-dim)' }}>
                  S/ {product.prices[size].price}
                </div>
              </button>
            ))}
          </div>

          {/* Botón agregar */}
          <button
            className={`btn-gold w-full py-2.5 text-xs mt-1 ${!selectedSize ? 'opacity-40 cursor-not-allowed' : ''}`}
            onClick={handleAddToCart}
            disabled={!selectedSize || !product.stock}
          >
            {added ? '✓ ¡Agregado!' : 'Agregar al carrito'}
          </button>
        </div>
      </article>

      {/* Modal detalle */}
      {modalOpen && (
        <ProductModal
          product={product}
          onClose={() => setModalOpen(false)}
          onAddToCart={(p, size) => {
            addItem(p, size)
            setModalOpen(false)
          }}
        />
      )}
    </>
  )
}
