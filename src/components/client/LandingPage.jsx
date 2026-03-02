import ProductCatalog from './ProductCatalog'
import AdSensePlaceholder from '../shared/AdSensePlaceholder'

const WA_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? '51947328835'

const BRANDS = [
  'Louis Vuitton', 'Dior', 'Chanel', 'Xerjoff', 'Tom Ford',
  'Initio Parfums', 'Lattafa', 'Memo Paris', 'Maison Margiela', 'Montale',
]

export default function LandingPage() {
  return (
    <main>
      {/* HERO */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden pt-16"
        style={{ background: 'var(--obsidian-black)' }}
      >
        {/* Fondo radial dorado */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(212,175,55,0.10) 0%, transparent 65%), ' +
              'radial-gradient(ellipse 50% 40% at 80% 100%, rgba(79,195,247,0.04) 0%, transparent 60%)',
          }}
        />

        {/* Particulas decorativas */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width:  `${3 + (i % 4) * 2}px`,
                height: `${3 + (i % 4) * 2}px`,
                background: i % 3 === 0 ? 'var(--gold-primary)' : 'var(--gold-dim)',
                opacity: 0.15 + (i % 3) * 0.05,
                left:   `${(i * 83) % 100}%`,
                top:    `${(i * 57) % 100}%`,
                filter: 'blur(1px)',
              }}
            />
          ))}
        </div>

        {/* Lineas decorativas laterales */}
        <div
          className="absolute left-8 top-1/4 bottom-1/4 w-px hidden lg:block"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(212,175,55,0.2), transparent)' }}
        />
        <div
          className="absolute right-8 top-1/4 bottom-1/4 w-px hidden lg:block"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(212,175,55,0.2), transparent)' }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Tagline pill */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8"
            style={{
              background: 'rgba(212,175,55,0.08)',
              border: '1px solid rgba(212,175,55,0.2)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--gold-primary)' }} />
            <p className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: 'var(--gold-dim)' }}>
              Fragancias de Lujo
            </p>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--gold-primary)' }} />
          </div>

          {/* Titulo principal */}
          <h1
            className="font-black leading-none mb-5"
            style={{
              fontSize: 'clamp(3.2rem, 11vw, 7.5rem)',
              color: 'var(--white-primary)',
              letterSpacing: '-0.02em',
            }}
          >
            Perfumes{' '}
            <span className="gold-gradient">Miky</span>
          </h1>

          {/* Linea decorativa bajo el titulo */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px flex-1 max-w-24" style={{ background: 'linear-gradient(to right, transparent, var(--gold-dim))' }} />
            <span style={{ color: 'var(--gold-primary)', fontSize: '0.75rem' }}>✦</span>
            <div className="h-px flex-1 max-w-24" style={{ background: 'linear-gradient(to left, transparent, var(--gold-dim))' }} />
          </div>

          {/* Subtitulo */}
          <p
            className="text-lg md:text-xl mb-10 max-w-xl mx-auto font-light"
            style={{ color: 'var(--white-dim)', lineHeight: 1.7 }}
          >
            Decants premium de las mejores casas de perfumeria del mundo.
            <br />
            <span style={{ color: 'var(--gold-primary)', fontWeight: 500 }}>
              Louis Vuitton · Dior · Xerjoff · Tom Ford
            </span>
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#catalogo"
              className="btn-gold px-10 py-3.5 text-sm w-full sm:w-auto"
              style={{ borderRadius: '10px' }}
            >
              Ver Catalogo
            </a>
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold px-10 py-3.5 text-sm flex items-center justify-center gap-2 w-full sm:w-auto"
              style={{ borderRadius: '10px' }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.1-.471-.149-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.1-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.58-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.086 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.521 5.857L.057 23.882l6.198-1.628A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.908 0-3.688-.504-5.223-1.383l-.374-.222-3.876 1.019 1.036-3.787-.243-.39A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              WhatsApp
            </a>
          </div>

          {/* Indicadores de categoria */}
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: 'Disenador', color: '#60A5FA' },
              { label: 'Autor',     color: '#A78BFA' },
              { label: 'Arabe',     color: '#FBBF24' },
              { label: 'Oriental',  color: '#FB923C' },
            ].map(c => (
              <span
                key={c.label}
                className="flex items-center gap-1.5 text-xs font-medium"
                style={{ color: 'var(--white-dim)' }}
              >
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.color }} />
                {c.label}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs tracking-widest" style={{ color: 'var(--white-dim)' }}>SCROLL</span>
          <div
            className="w-px h-10 animate-pulse"
            style={{ background: 'linear-gradient(to bottom, transparent, var(--gold-primary))' }}
          />
        </div>
      </section>

      {/* Marquee de marcas */}
      <div
        className="overflow-hidden py-4"
        style={{
          background: 'var(--obsidian-deep)',
          borderTop: '1px solid rgba(212,175,55,0.1)',
          borderBottom: '1px solid rgba(212,175,55,0.1)',
        }}
      >
        <div
          className="flex gap-10 items-center"
          style={{ animation: 'marquee 22s linear infinite', width: 'max-content' }}
        >
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span
              key={i}
              className="text-xs font-semibold uppercase whitespace-nowrap"
              style={{
                color: i % 2 === 0 ? 'var(--gold-dim)' : 'var(--obsidian-border)',
                letterSpacing: '0.2em',
              }}
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* AdSense entre hero y catalogo */}
      <div
        className="flex justify-center py-6"
        style={{ background: 'var(--obsidian-black)' }}
      >
        <AdSensePlaceholder slot="banner" />
      </div>

      {/* CATALOGO */}
      <div id="catalogo" style={{ background: 'var(--obsidian-black)' }}>
        <ProductCatalog />
      </div>

      {/* SECCION INFO */}
      <section
        className="py-20 px-4"
        style={{ background: 'var(--obsidian-deep)' }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--gold-dim)' }}>
              Por que elegirnos?
            </p>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--white-primary)' }}>
              La experiencia <span className="gold-gradient">Perfumes Miky</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '💎',
                title: 'Calidad Garantizada',
                desc: 'Decants extraidos directamente de frascos originales. Autenticidad 100%.',
              },
              {
                icon: '🚚',
                title: 'Envios a todo Peru',
                desc: 'Empaque seguro y discreto. Coordina tu envio via WhatsApp en horas.',
              },
              {
                icon: '🌟',
                title: 'Marcas de Lujo',
                desc: 'Louis Vuitton, Dior, Xerjoff, Tom Ford, Initio y mas marcas premium.',
              },
            ].map(item => (
              <div key={item.title} className="glass-card p-7 text-center">
                <div
                  className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center text-2xl"
                  style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.15)' }}
                >
                  {item.icon}
                </div>
                <h3 className="font-bold mb-2" style={{ color: 'var(--gold-primary)' }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--white-dim)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-14">
          <AdSensePlaceholder slot="rectangle" />
        </div>
      </section>
    </main>
  )
}