import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

/**
 * Hook para obtener productos.
 * - Clientes: solo productos en stock
 * - Admin / Supervisor: todos los productos
 */
export function useProducts({ onlyInStock = true } = {}) {
  const { role } = useAuth()
  const [products, setProducts] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    let query = supabase.from('products').select('*').order('brand')

    if (onlyInStock && role === 'user') {
      query = query.eq('stock', true)
    }

    const { data, error } = await query
    if (error) setError(error.message)
    else setProducts(data ?? [])
    setLoading(false)
  }, [onlyInStock, role])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  return { products, loading, error, refetch: fetchProducts }
}

/**
 * Hook para CRUD de productos (Admin)
 */
export function useProductAdmin() {
  const [saving,   setSaving]   = useState(false)
  const [deleting, setDeleting] = useState(false)

  const createProduct = async (data) => {
    setSaving(true)
    const result = await supabase.from('products').insert([data]).select().single()
    setSaving(false)
    return result
  }

  const updateProduct = async (id, data) => {
    setSaving(true)
    const result = await supabase.from('products').update(data).eq('id', id).select().single()
    setSaving(false)
    return result
  }

  const deleteProduct = async (id) => {
    setDeleting(true)
    const result = await supabase.from('products').delete().eq('id', id)
    setDeleting(false)
    return result
  }

  const updateStock = async (id, stock_qty) => {
    return supabase.from('products').update({ stock_qty }).eq('id', id)
  }

  return { createProduct, updateProduct, deleteProduct, updateStock, saving, deleting }
}
