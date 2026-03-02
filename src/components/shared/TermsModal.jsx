import { useEffect, useState } from 'react'

const TABS = [
  { id: 'terms',    label: 'Términos y Condiciones' },
  { id: 'privacy',  label: 'Privacidad' },
  { id: 'purchase', label: 'Términos de Compra' },
]

const CONTENT = {
  terms: {
    title: 'Términos y Condiciones',
    sections: [
      {
        heading: '1. Aceptación',
        body: 'Al acceder y usar Perfumes Miky, aceptas estos términos en su totalidad. Si no estás de acuerdo con alguna parte, te pedimos no utilizar nuestros servicios.',
      },
      {
        heading: '2. Productos',
        body: 'Todos nuestros decants son extraídos de frascos originales 100% auténticos. Las fotografías son referenciales; el color y la presentación pueden variar levemente.',
      },
      {
        heading: '3. Precios',
        body: 'Los precios están expresados en Soles peruanos (S/) e incluyen IGV. Perfumes Miky se reserva el derecho de modificar precios sin previo aviso.',
      },
      {
        heading: '4. Disponibilidad',
        body: 'El stock mostrado es en tiempo real. En caso de agotarse un producto después de tu pedido, te contactaremos de inmediato para ofrecer alternativas o reembolso.',
      },
      {
        heading: '5. Limitación de Responsabilidad',
        body: 'No somos responsables por reacciones alérgicas derivadas del uso de fragancias. Recomendamos realizar una prueba en piel pequeña antes del uso extendido.',
      },
      {
        heading: '6. Modificaciones',
        body: 'Nos reservamos el derecho de actualizar estos términos. Los cambios entrarán en vigencia al ser publicados en esta plataforma.',
      },
    ],
  },
  privacy: {
    title: 'Política de Privacidad',
    sections: [
      {
        heading: '1. Datos que recopilamos',
        body: 'Recopilamos nombre, número de teléfono y datos de pedido únicamente para procesar tus compras. No compartimos tu información con terceros sin tu consentimiento.',
      },
      {
        heading: '2. Uso de la información',
        body: 'Tu información se usa exclusivamente para: confirmar pedidos, coordinar envíos y brindarte atención personalizada vía WhatsApp.',
      },
      {
        heading: '3. Cookies',
        body: 'Usamos cookies de sesión para mantener tu carrito activo. No usamos cookies de rastreo de terceros.',
      },
      {
        heading: '4. Seguridad',
        body: 'Los datos se almacenan en servidores seguros (Supabase / PostgreSQL) con cifrado en tránsito (TLS) y en reposo.',
      },
      {
        heading: '5. Tus derechos',
        body: 'Puedes solicitar la eliminación de tus datos en cualquier momento escribiéndonos por WhatsApp al +51 947 328 835.',
      },
      {
        heading: '6. Menores de edad',
        body: 'Nuestros servicios están dirigidos a mayores de 18 años. No recopilamos intencionalmente datos de menores.',
      },
    ],
  },
  purchase: {
    title: 'Términos de Compra',
    sections: [
      {
        heading: '1. Proceso de pedido',
        body: 'Los pedidos se realizan a través de WhatsApp o Telegram. Al enviar tu ticket de pedido, un asesor confirmará disponibilidad y método de pago en menos de 24 horas.',
      },
      {
        heading: '2. Métodos de pago',
        body: 'Aceptamos: Yape, Plin, transferencia bancaria BCP / Interbank y efectivo contra entrega en Lima Metropolitana (sujeto a confirmación).',
      },
      {
        heading: '3. Envíos',
        body: 'Realizamos envíos a todo el Perú vía Shalom, Olva Courier o servicio delivery en Lima. El costo de envío varía según destino y se comunica al confirmar el pedido.',
      },
      {
        heading: '4. Tiempos de entrega',
        body: 'Lima: 1-2 días hábiles. Provincias: 3-7 días hábiles. Los tiempos son referenciales y pueden variar por factores externos.',
      },
      {
        heading: '5. Devoluciones',
        body: 'Por la naturaleza del producto (frasco abierto), no aceptamos devoluciones por cambio de opinión. Sí aceptamos cambios si el producto llega dañado o incorrecto (presentar foto en 24 h).',
      },
      {
        heading: '6. Garantía de autenticidad',
        body: 'Garantizamos que todos los decants provienen de botellas originales. Si tienes dudas sobre autenticidad, te invitamos a visitar nuestra tienda física o solicitar verificación.',
      },
    ],
  },
}

export default function TermsModal({ isOpen, onClose, defaultTab = 'terms' }) {
  const [activeTab, setActiveTab] = useState(defaultTab)

  useEffect(() => {
    if (isOpen) setActiveTab(defaultTab)
  }, [isOpen, defaultTab])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    if (isOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const data = CONTENT[activeTab]

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full sm:max-w-2xl max-h-[90vh] flex flex-col rounded-t-2xl sm:rounded-2xl overflow-hidden"
        style={{
          background: 'var(--obsidian-deep)',
          border: '1px solid rgba(212,175,55,0.25)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: '1px solid rgba(212,175,55,0.12)' }}
        >
          <div className="flex items-center gap-2">
            <span className="text-lg" style={{ color: 'var(--gold-primary)' }}>⚖</span>
            <h2 className="font-bold text-base" style={{ color: 'var(--white-primary)' }}>
              {data.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            style={{ color: 'var(--white-dim)', background: 'rgba(255,255,255,0.05)' }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div
          className="flex gap-1 px-4 pt-3 pb-0"
          style={{ borderBottom: '1px solid rgba(212,175,55,0.08)' }}
        >
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative px-3 py-2 text-xs font-semibold rounded-t-lg transition-all whitespace-nowrap"
              style={{
                color: activeTab === tab.id ? 'var(--gold-primary)' : 'var(--white-dim)',
                background: activeTab === tab.id ? 'rgba(212,175,55,0.08)' : 'transparent',
                borderBottom: activeTab === tab.id ? '2px solid var(--gold-primary)' : '2px solid transparent',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body scrollable */}
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
          {data.sections.map(s => (
            <div key={s.heading}>
              <h3
                className="font-bold text-sm mb-1.5"
                style={{ color: 'var(--gold-light)' }}
              >
                {s.heading}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--white-dim)' }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>

        {/* Footer del modal */}
        <div
          className="px-6 py-4 flex items-center justify-between"
          style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}
        >
          <p className="text-xs" style={{ color: 'var(--obsidian-border)' }}>
            Última actualización: Marzo 2026
          </p>
          <button onClick={onClose} className="btn-gold text-xs px-5 py-2">
            Entendido
          </button>
        </div>
      </div>
    </div>
  )
}
