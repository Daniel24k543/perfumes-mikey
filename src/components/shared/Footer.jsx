import { useState } from 'react'
import TermsModal from './TermsModal'

const WA_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? '51947328835'
const TG_USER   = import.meta.env.VITE_TELEGRAM_USERNAME ?? 'perfumesmiky'

export default function Footer() {
  const [terms, setTerms] = useState({ open: false, tab: 'terms' })

  const openTerms = (tab) => setTerms({ open: true, tab })

  return (
    <>
      <footer
        style={{
          background: 'var(--obsidian-deep)',
          borderTop: '1px solid rgba(212,175,55,0.18)',
        }}
      >
        {/* ── Franja superior: 3 columnas ── */}
        <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Col 1 — Marca */}
          <div>
            <div className="flex items-baseline gap-1.5 mb-4">
              <span
                className="text-2xl font-black uppercase tracking-widest"
                style={{ color: 'var(--gold-primary)', letterSpacing: '0.12em' }}
              >
                Perfumes
              </span>
              <span
                className="text-2xl font-light uppercase tracking-widest"
                style={{ color: 'var(--white-primary)' }}
              >
                Miky
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--white-dim)' }}>
              Decants premium extraídos directamente de frascos originales.
              Las mejores fragancias del mundo, en pequeñas presentaciones para ti.
            </p>
            {/* Redes */}
            <div className="flex gap-3">
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg transition-all"
                style={{
                  background: 'rgba(37,211,102,0.1)',
                  border: '1px solid rgba(37,211,102,0.3)',
                  color: '#25D366',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(37,211,102,0.18)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(37,211,102,0.1)'}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.1-.471-.149-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.1-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.58-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.086 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.521 5.857L.057 23.882l6.198-1.628A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.908 0-3.688-.504-5.223-1.383l-.374-.222-3.876 1.019 1.036-3.787-.243-.39A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
                WhatsApp
              </a>
              <a
                href={`https://t.me/${TG_USER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg transition-all"
                style={{
                  background: 'rgba(79,195,247,0.1)',
                  border: '1px solid rgba(79,195,247,0.3)',
                  color: '#4FC3F7',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(79,195,247,0.18)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(79,195,247,0.1)'}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.013 9.482c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L6.116 14.4l-2.95-.924c-.64-.203-.654-.64.136-.953l11.51-4.434c.534-.192 1.001.13.75.159z"/>
                </svg>
                Telegram
              </a>
            </div>
          </div>

          {/* Col 2 — Navegación */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-widest mb-5"
              style={{ color: 'var(--gold-dim)' }}
            >
              Navegación
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Inicio',    href: '/' },
                { label: 'Catálogo', href: '/#catalogo' },
                { label: 'WhatsApp', href: `https://wa.me/${WA_NUMBER}`, external: true },
                { label: 'Telegram', href: `https://t.me/${TG_USER}`, external: true },
              ].map(l => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.external ? '_blank' : undefined}
                    rel={l.external ? 'noopener noreferrer' : undefined}
                    className="text-sm transition-colors flex items-center gap-1.5"
                    style={{ color: 'var(--white-dim)' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold-primary)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--white-dim)'}
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: 'var(--gold-dim)' }}
                    />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contacto */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-widest mb-5"
              style={{ color: 'var(--gold-dim)' }}
            >
              Contacto
            </h4>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--white-dim)' }}>
              <li className="flex items-start gap-2">
                <span style={{ color: 'var(--gold-primary)' }}>📍</span>
                <span>Lima, Perú</span>
              </li>
              <li className="flex items-start gap-2">
                <span style={{ color: 'var(--gold-primary)' }}>📞</span>
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--white-dim)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--white-dim)'}
                >
                  +51 947 328 835
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span style={{ color: 'var(--gold-primary)' }}>🕐</span>
                <span>Lun–Sáb: 9 am – 8 pm</span>
              </li>
              <li className="flex items-start gap-2">
                <span style={{ color: 'var(--gold-primary)' }}>✈</span>
                <span>Envíos a todo el Perú</span>
              </li>
            </ul>

            {/* Marcas destacadas */}
            <div className="mt-5">
              <p className="text-xs mb-2" style={{ color: 'var(--gold-dim)' }}>Marcas disponibles:</p>
              <div className="flex flex-wrap gap-1.5">
                {['Louis Vuitton','Dior','Chanel','Xerjoff','Tom Ford','Initio','Lattafa'].map(b => (
                  <span
                    key={b}
                    className="text-xs px-2 py-0.5 rounded"
                    style={{
                      background: 'rgba(212,175,55,0.07)',
                      border: '1px solid rgba(212,175,55,0.15)',
                      color: 'var(--white-dim)',
                    }}
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Separador ── */}
        <div
          className="mx-6"
          style={{ height: '1px', background: 'rgba(212,175,55,0.1)' }}
        />

        {/* ── Franja inferior: copyright + legal ── */}
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: 'var(--obsidian-border)' }}>
            © {new Date().getFullYear()}{' '}
            <span style={{ color: 'var(--gold-dim)' }}>Perfumes Miky</span>
            {' '}— Todos los derechos reservados
          </p>

          {/* Botones legales */}
          <div className="flex flex-wrap justify-center sm:justify-end gap-2">
            {[
              { label: 'Términos y condiciones', tab: 'terms' },
              { label: 'Privacidad',             tab: 'privacy' },
              { label: 'Términos de compra',     tab: 'purchase' },
            ].map(item => (
              <button
                key={item.tab}
                onClick={() => openTerms(item.tab)}
                className="text-xs px-3 py-1 rounded-full transition-all"
                style={{
                  color: 'var(--white-dim)',
                  border: '1px solid rgba(212,175,55,0.15)',
                  background: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(212,175,55,0.5)'
                  e.currentTarget.style.color = 'var(--gold-primary)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(212,175,55,0.15)'
                  e.currentTarget.style.color = 'var(--white-dim)'
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Modal de términos */}
      <TermsModal
        isOpen={terms.open}
        defaultTab={terms.tab}
        onClose={() => setTerms(t => ({ ...t, open: false }))}
      />
    </>
  )
}
