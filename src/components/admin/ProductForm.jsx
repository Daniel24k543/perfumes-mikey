import { useState } from 'react'
import { useProducts } from '../../hooks/useProducts'
import { useProductAdmin } from '../../hooks/useProducts'
import { useProductsRealtime } from '../../hooks/useRealtime'
import LoadingSpinner from '../shared/LoadingSpinner'

const INITIAL = {
  brand: '', name: '', description: '', category: 'Diseñador',
  gender: 'Unisex', stock_qty: 10, featured: false,
  main_accords: '',
  prices: {
    '3ml':  { price: 0, available: true },
    '5ml':  { price: 0, available: true },
    '10ml': { price: 0, available: true },
  },
}

export default function ProductForm({ product = null, onSaved, onCancel }) {
  const { createProduct, updateProduct, saving } = useProductAdmin()
  const isEdit = !!product

  const [form, setForm] = useState(isEdit ? {
    ...product,
    main_accords: product.main_accords?.join(', ') ?? '',
  } : INITIAL)

  const setField = (key, val) => setForm(prev => ({ ...prev, [key]: val }))
  const setPrice = (size, key, val) => setForm(prev => ({
    ...prev,
    prices: {
      ...prev.prices,
      [size]: { ...prev.prices[size], [key]: val },
    },
  }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      main_accords: form.main_accords
        ? form.main_accords.split(',').map(s => s.trim()).filter(Boolean)
        : [],
    }
    delete payload.main_accords_str

    let result
    if (isEdit) result = await updateProduct(product.id, payload)
    else result = await createProduct(payload)

    if (!result.error) onSaved(result.data)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1 uppercase tracking-wider"
            style={{ color: 'var(--white-dim)' }}>Marca *</label>
          <input required className="input-obsidian text-sm" value={form.brand}
            onChange={e => setField('brand', e.target.value)} placeholder="Louis Vuitton" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1 uppercase tracking-wider"
            style={{ color: 'var(--white-dim)' }}>Nombre *</label>
          <input required className="input-obsidian text-sm" value={form.name}
            onChange={e => setField('name', e.target.value)} placeholder="Ombre Nomade" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1 uppercase tracking-wider"
          style={{ color: 'var(--white-dim)' }}>Descripción</label>
        <textarea rows={2} className="input-obsidian text-sm resize-none" value={form.description ?? ''}
          onChange={e => setField('description', e.target.value)} placeholder="Descripción breve..." />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1 uppercase tracking-wider"
            style={{ color: 'var(--white-dim)' }}>Categoría</label>
          <select className="input-obsidian text-sm" value={form.category}
            onChange={e => setField('category', e.target.value)}>
            {['Diseñador','Autor','Árabe','Oriental'].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1 uppercase tracking-wider"
            style={{ color: 'var(--white-dim)' }}>Género</label>
          <select className="input-obsidian text-sm" value={form.gender}
            onChange={e => setField('gender', e.target.value)}>
            {['Masculino','Femenino','Unisex'].map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1 uppercase tracking-wider"
            style={{ color: 'var(--white-dim)' }}>Stock (unidades)</label>
          <input type="number" min={0} className="input-obsidian text-sm" value={form.stock_qty}
            onChange={e => setField('stock_qty', Number(e.target.value))} />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1 uppercase tracking-wider"
          style={{ color: 'var(--white-dim)' }}>Accords (separados por coma)</label>
        <input className="input-obsidian text-sm" value={form.main_accords}
          onChange={e => setField('main_accords', e.target.value)}
          placeholder="Oud, Cuero, Amaderado, Especiado" />
      </div>

      {/* Precios */}
      <div>
        <label className="block text-xs font-semibold mb-2 uppercase tracking-wider"
          style={{ color: 'var(--white-dim)' }}>Precios en S/</label>
        <div className="grid grid-cols-3 gap-3">
          {['3ml','5ml','10ml'].map(size => (
            <div key={size}
              className="p-3 rounded-lg"
              style={{ background: 'rgba(212,175,55,0.05)', border: '1px solid rgba(212,175,55,0.15)' }}>
              <p className="text-xs font-bold mb-2" style={{ color: 'var(--gold-primary)' }}>{size}</p>
              <input
                type="number" min={0} step="0.50"
                className="input-obsidian text-sm mb-2"
                placeholder="S/ 0.00"
                value={form.prices[size].price}
                onChange={e => setPrice(size, 'price', Number(e.target.value))}
              />
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.prices[size].available}
                  onChange={e => setPrice(size, 'available', e.target.checked)}
                  className="accent-yellow-500"
                />
                <span className="text-xs" style={{ color: 'var(--white-dim)' }}>Disponible</span>
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input type="checkbox" id="featured" className="accent-yellow-500"
          checked={form.featured} onChange={e => setField('featured', e.target.checked)} />
        <label htmlFor="featured" className="text-sm cursor-pointer" style={{ color: 'var(--white-dim)' }}>
          Producto destacado (badge ★ PREMIUM)
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving} className="btn-gold flex-1 py-3 disabled:opacity-50">
          {saving ? 'Guardando...' : isEdit ? 'Actualizar producto' : 'Crear producto'}
        </button>
        <button type="button" onClick={onCancel} className="btn-outline-gold px-6">
          Cancelar
        </button>
      </div>
    </form>
  )
}
