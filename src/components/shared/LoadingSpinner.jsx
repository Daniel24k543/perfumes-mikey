export default function LoadingSpinner({ label = 'Cargando...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div
        className="w-12 h-12 rounded-full border-2 border-t-transparent animate-spin"
        style={{ borderColor: 'rgba(212,175,55,0.3)', borderTopColor: 'transparent' }}
      />
      <p className="text-sm" style={{ color: 'var(--white-dim)' }}>{label}</p>
    </div>
  )
}
