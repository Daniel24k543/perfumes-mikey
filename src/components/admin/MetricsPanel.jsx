export default function MetricsPanel({ products, orders = [] }) {
  const totalProducts = products.length
  const inStock       = products.filter(p => p.stock).length
  const outOfStock    = totalProducts - inStock

  const avgPrice3ml = products.length
    ? (products.reduce((acc, p) => acc + (p.prices?.['3ml']?.price ?? 0), 0) / products.length).toFixed(0)
    : 0

  const totalRevenue = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((acc, o) => acc + Number(o.total ?? 0), 0)

  const pendingOrders    = orders.filter(o => o.status === 'pending').length
  const confirmedOrders  = orders.filter(o => o.status === 'confirmed').length

  const cards = [
    { label: 'Total Productos',  value: totalProducts, icon: '🧴', color: '#60A5FA' },
    { label: 'En Stock',         value: inStock,        icon: '✅', color: '#34D399' },
    { label: 'Agotados',         value: outOfStock,     icon: '❌', color: '#FF4757' },
    { label: 'Precio prom. 3ml', value: `S/ ${avgPrice3ml}`, icon: '💰', color: '#D4AF37' },
    { label: 'Pedidos pendientes', value: pendingOrders,   icon: '📦', color: '#FBBF24' },
    { label: 'Ingresos totales', value: `S/ ${totalRevenue.toFixed(0)}`, icon: '📊', color: '#A78BFA' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
      {cards.map(card => (
        <div
          key={card.label}
          className="glass-card p-4 text-center"
        >
          <div className="text-2xl mb-1">{card.icon}</div>
          <div className="text-xl font-black" style={{ color: card.color }}>{card.value}</div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--white-dim)' }}>{card.label}</div>
        </div>
      ))}
    </div>
  )
}
