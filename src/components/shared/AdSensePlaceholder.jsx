/**
 * Placeholder de Google AdSense.
 * Reemplaza los comentarios con tu código de AdSense real.
 */
export default function AdSensePlaceholder({ slot = 'banner', className = '' }) {
  const sizes = {
    banner:    { w: '100%', h: '90px',  label: 'Banner 728×90' },
    rectangle: { w: '300px', h: '250px', label: 'Rectángulo 300×250' },
    inline:    { w: '100%', h: '120px', label: 'Anuncio Inline' },
  }
  const { w, h, label } = sizes[slot] ?? sizes.banner

  return (
    <div
      className={`flex items-center justify-center text-xs font-mono rounded-lg ${className}`}
      style={{
        width: w,
        height: h,
        border: '1px dashed rgba(212,175,55,0.2)',
        background: 'rgba(212,175,55,0.03)',
        color: 'rgba(212,175,55,0.4)',
      }}
    >
      {/* ── REEMPLAZAR CON CÓDIGO ADSENSE ── */}
      {/* <ins className="adsbygoogle" data-ad-client="ca-pub-XXXXXX" data-ad-slot="YYYYYY" /> */}
      AdSense · {label}
    </div>
  )
}
