import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function LoginPage() {
  const { signIn } = useAuth()
  const navigate   = useNavigate()

  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data, error } = await signIn(email, password)
    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    // Redirigir según rol
    const role = data?.user?.user_metadata?.role
    if (role === 'admin')      navigate('/admin')
    else if (role === 'supervisor') navigate('/supervisor')
    else navigate('/')
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'var(--obsidian-black)' }}
    >
      {/* Fondo decorativo */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, var(--gold-primary), transparent 60%)',
        }}
      />

      <div
        className="glass-card w-full max-w-md p-8 animate-fade-in-up relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black tracking-tight mb-1">
            <span style={{ color: 'var(--gold-primary)' }}>Perfumes</span>{' '}
            <span style={{ color: 'var(--white-primary)' }}>Miky</span>
          </h1>
          <p className="text-sm" style={{ color: 'var(--white-dim)' }}>
            Acceso al panel de gestión
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
              style={{ color: 'var(--white-dim)' }}>
              Correo electrónico
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="input-obsidian"
              placeholder="admin@perfumesmiky.pe"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
              style={{ color: 'var(--white-dim)' }}>
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="input-obsidian"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div
              className="text-sm p-3 rounded-lg"
              style={{ background: 'rgba(255,71,87,0.1)', color: 'var(--danger)', border: '1px solid rgba(255,71,87,0.3)' }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-gold w-full py-3 text-sm mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <p className="text-center text-xs mt-6" style={{ color: 'var(--white-dim)' }}>
          ¿Solo quieres ver el catálogo?{' '}
          <a href="/" className="underline" style={{ color: 'var(--gold-primary)' }}>
            Ir al inicio
          </a>
        </p>
      </div>
    </div>
  )
}
