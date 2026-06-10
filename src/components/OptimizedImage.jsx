import { useState, useEffect, useRef } from 'react'

const SVG_PLACEHOLDER = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#e5e7eb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-size="14" font-family="sans-serif">Cargando...</text></svg>'
)

export default function OptimizedImage({ src, alt, className = '', width, height, onLoad }) {
  const [loaded, setLoaded] = useState(false)
  const [inView, setInView] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    const el = imgRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const handleLoad = () => {
    setLoaded(true)
    onLoad?.()
  }

  return (
    <div ref={imgRef} className={`relative overflow-hidden ${className}`} style={{ width, height }}>
      {!loaded && (
        <img
          src={SVG_PLACEHOLDER}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover blur-sm"
          style={{ filter: 'blur(8px)' }}
        />
      )}
      {inView && (
        <img
          src={src}
          alt={alt || 'Imagen del diagnóstico'}
          className={`size-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={handleLoad}
          onError={() => setLoaded(true)}
        />
      )}
    </div>
  )
}
