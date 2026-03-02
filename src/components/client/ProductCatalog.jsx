import { useState, useCallback } from 'react'
import { useProducts } from '../../hooks/useProducts'
import { useProductsRealtime } from '../../hooks/useRealtime'
import ProductCard from './ProductCard'
import LoadingSpinner from '../shared/LoadingSpinner'
import AdSensePlaceholder from '../shared/AdSensePlaceholder'

const CATEGORIES = ['Todos', 'Diseñador', 'Autor', 'Árabe', 'Oriental']
const GENDERS    = ['Todos', 'Masculino', 'Femenino', 'Unisex']

export default function ProductCatalog() {
  const { products, loading, error, refetch } = useProducts({ onlyInStock: true })

  const [search,   setSearch]   = useState('')
  const [category, setCategory] = useState('Todos')
  const [gender,   setGender]   = useState('Todos')
  const [sortBy,   setSortBy]   = useState('brand')

  /* ── Realtime: actualizar catálogo cuando cambia el stock ── */
  const handleRealtimeUpdate = useCallback(() => {
    refetch()
  }, [refetch])
  useProductsRealtime(handleRealtimeUpdate)

  /* ── Filtros ── */
  const filtered = products
    .filter(p => {
      const q = search.toLowerCase()
      const matchSearch = !q ||
        p.brand.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q)  ||
        p.main_accords?.some(a => a.toLowerCase().includes(q))
      const matchCategory = category === 'Todos' || p.category === category
      const matchGender   = gender   === 'Todos' || p.gender   === gender
      return matchSearch && matchCategory && matchGender
    })
    .sort((a, b) => {
      if (sortBy === 'brand')   return a.brand.localeCompare(b.brand)
      if (sortBy === 'name')    return a.name.localeCompare(b.name)
      if (sortBy === 'priceAsc')  return (a.prices['3ml']?.price ?? 0) - (b.prices['3ml']?.price ?? 0)
      if (sortBy === 'priceDesc') return (b.prices['3ml']?.price ?? 0) - (a.prices['3ml']?.price ?? 0)
      return 0
    })

  if (loading) return <LoadingSpinner label="Cargando catálogo..." />
  if (error)   return (
    <p className="text-center py-20 text-red-400">Error al cargar productos: {error}</p>
  )

  return (
    <section id="catalogo" className="max-w-7xl mx-auto px-4 py-12">
      {/* AdSense Banner superior */}
      <div className="flex justify-center mb-8">
        <AdSensePlaceholder slot="banner" />
      </div>

      {/* Encabezado + controles */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-black" style={{ color: 'var(--white-primary)' }}>
            Catálogo de{' '}
            <span className="gold-gradient">Fragancias</span>
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--white-dim)' }}>
            {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'} disponibles
          </p>
        </div>

        {/* Buscador */}
        <div className="flex gap-2 flex-wrap">
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar marca, nombre..."
            className="input-obsidian max-w-xs"
            style={{ width: '220px' }}
          />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="input-obsidian"
            style={{ width: '160px' }}
          >
            <option value="brand">Ordenar: Marca</option>
            <option value="name">Ordenar: Nombre</option>
            <option value="priceAsc">Precio: Menor</option>
            <option value="priceDesc">Precio: Mayor</option>
          </select>
        </div>
      </div>

      {/* Filtros categoría */}
      <div className="flex gap-2 flex-wrap mb-4">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all ${
              category === cat ? 'btn-gold' : 'btn-outline-gold'
            }`}
          >
            {cat}
          </button>
        ))}
        <div className="w-px mx-1" style={{ background: 'rgba(212,175,55,0.2)' }} />
        {GENDERS.map(g => (
          <button
            key={g}
            onClick={() => setGender(g)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all ${
              gender === g ? 'btn-gold' : 'btn-outline-gold'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Grid de productos */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-lg" style={{ color: 'var(--white-dim)' }}>No se encontraron productos</p>
          <button
            onClick={() => { setSearch(''); setCategory('Todos'); setGender('Todos') }}
            className="btn-outline-gold mt-4 text-xs"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((product, idx) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${idx * 40}ms` }}
            >
              <ProductCard product={product} />
              {/* AdSense inline cada 8 productos */}
              {(idx + 1) % 8 === 0 && (
                <div className="col-span-full flex justify-center my-6">
                  <AdSensePlaceholder slot="rectangle" />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* AdSense Banner inferior */}
      <div className="flex justify-center mt-12">
        <AdSensePlaceholder slot="banner" />
      </div>
    </section>
  )
}
