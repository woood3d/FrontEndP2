import { useEffect } from 'react'

const colores = {
  exito: 'bg-green-600',
  info: 'bg-blue-600',
  error: 'bg-red-600',
}

export default function Toast({ mensaje, tipo = 'exito', duracion = 4000, onCerrar }) {
  useEffect(() => {
    if (!mensaje) return
    const t = setTimeout(onCerrar, duracion)
    return () => clearTimeout(t)
  }, [mensaje, duracion, onCerrar])

  if (!mensaje) return null

  return (
    <div className="fixed top-4 right-4 z-[60] animate-fade-in">
      <div className={`flex items-center gap-2 rounded-lg ${colores[tipo]} px-5 py-3 text-sm text-white shadow-lg`}>
        <span>{tipo === 'exito' ? '✓' : tipo === 'error' ? '✕' : 'ℹ'}</span>
        <span>{mensaje}</span>
        <button onClick={onCerrar} className="ml-2 text-white/80 hover:text-white">✕</button>
      </div>
    </div>
  )
}
