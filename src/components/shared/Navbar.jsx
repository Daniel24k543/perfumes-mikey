import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import useCartStore from '../../store/cartStore'
import Cart from '../cart/Cart'

export default function Navbar() {
  const { user, role, signOut } = useAuth()
  const navigate  = useNavigate()
  const location  = useLocation()
  const totalItems = useCartStore(s => s.items.reduce((a, i) => a + i.qty, 0))
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Detectar scroll para intensificar fondo
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cerrar menú al cambiar ruta
  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  const NavLink = ({ to, children }) => (
    <Link
      to={to}
      className="text-sm font-medium transition-colors relative group"
      style={{ color: location.pathname === to ? 'var(--gold-primary)' : 'var(--white-dim)' }}
    >
      {children}
      <span
        className="absolute -bottom-1 left-0 h-px transition-all duration-300"
        style={{
          width: location.pathname === to ? '100%' : '0%',
          background: 'var(--gold-primary)',
        }}
      />
    </Link>
  )

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(10,10,15,0.97)' : 'rgba(10,10,15,0.88)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(212,175,55,0.2)',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.4)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 flex-shrink-0">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-black"
              style={{ background: 'linear-gradient(135deg, var(--gold-primary), var(--gold-light))', color: 'var(--obsidian-black)' }}
            >
              P
            </div>
            <div className="flex items-baseline gap-1">
              <span
                className="text-base font-black uppercase"
                style={{ color: 'var(--gold-primary)', letterSpacing: '0.1em' }}
              >
                Perfumes
              </span>
              <span
                className="text-base font-light uppercase"
                style={{ color: 'var(--white-primary)', letterSpacing: '0.1em' }}
              >
                Miky
              </span>
            </div>
          </Link>

          {/* Links desktop */}
          <div className="hidden md:flex items-center gap-7">
            <NavLink to="/">Catálogo</NavLink>
            {role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
            {(role === 'admin' || role === 'supervisor') && <NavLink to="/supervisor">Supervisor</NavLink>}
          </div>

          {/* Derecha: login + carrito + hamburguesa */}
          <div className="flex items-center gap-2">
            {/* Carrito */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-xl transition-all"
              style={{ color: 'var(--gold-primary)' }}
              aria-label="Abrir carrito"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && (
                <span
                  className="absolute -top-1 -right-1 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--gold-primary)', color: 'var(--obsidian-black)' }}
                >
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* Hamburguesa — solo móvil */}
            <button
              className="md:hidden p-2 rounded-xl transition-colors"
              style={{ color: 'var(--white-dim)' }}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Menú"
            >
              <div className="w-5 flex flex-col gap-1.5 items-end">
                <span
                  className="block h-px transition-all duration-300 origin-right"
                  style={{
                    width: menuOpen ? '100%' : '100%',
                    background: 'var(--gold-primary)',
                    transform: menuOpen ? 'rotate(-45deg) translateY(4px)' : 'none',
                  }}
                />
                <span
                  className="block h-px transition-all duration-300"
                  style={{
                    width: '70%',
                    background: 'var(--gold-primary)',
                    opacity: menuOpen ? 0 : 1,
                  }}
                />
                <span
                  className="block h-px transition-all duration-300 origin-right"
                  style={{
                    width: menuOpen ? '100%' : '100%',
                    background: 'var(--gold-primary)',
                    transform: menuOpen ? 'rotate(45deg) translateY(-4px)' : 'none',
                  }}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        <div
          className="md:hidden overflow-hidden transition-all duration-300"
          style={{
            maxHeight: menuOpen ? '300px' : '0px',
            borderTop: menuOpen ? '1px solid rgba(212,175,55,0.15)' : 'none',
          }}
        >
          <div className="px-5 py-4 flex flex-col gap-3" style={{ background: 'rgba(10,10,15,0.98)' }}>
            <Link to="/" className="text-sm py-2" style={{ color: 'var(--white-dim)', borderBottom: '1px solid rgba(212,175,55,0.08)' }}>Catálogo</Link>
            {role === 'admin' && (
              <Link to="/admin" className="text-sm py-2" style={{ color: 'var(--white-dim)', borderBottom: '1px solid rgba(212,175,55,0.08)' }}>Panel Admin</Link>
            )}
            {(role === 'admin' || role === 'supervisor') && (
              <Link to="/supervisor" className="text-sm py-2" style={{ color: 'var(--white-dim)', borderBottom: '1px solid rgba(212,175,55,0.08)' }}>Supervisor</Link>
            )}
            {user && (
              <button onClick={handleSignOut} className="btn-outline-gold text-xs py-2 w-full mt-1">Cerrar sesión</button>
            )}
          </div>
        </div>
      </nav>

      {/* Drawer del carrito */}
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
