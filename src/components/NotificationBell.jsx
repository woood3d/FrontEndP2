import { useState, useRef, useEffect } from 'react'
import { useSocket } from '../contexts/SocketContext'

const ICONOS_TIPO = {
  nuevo: '🔔',
  info: 'ℹ️',
  validado: '✅',
  resultado: '🏆',
  respuesta: '💬',
}

export default function NotificationBell() {
  const { notificaciones, noLeidas, marcarLeida, marcarTodasLeidas, conectado } = useSocket()
  const [abierto, setAbierto] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setAbierto(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setAbierto(!abierto)}
        className="relative flex size-8 items-center justify-center rounded-full text-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
        aria-label={`Notificaciones${noLeidas > 0 ? ` (${noLeidas} sin leer)` : ''}`}
      >
        <span role="img" aria-hidden>🔔</span>
        {!conectado && (
          <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-yellow-400" title="Usando polling" />
        )}
        {noLeidas > 0 && (
          <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            {noLeidas > 9 ? '9+' : noLeidas}
          </span>
        )}
      </button>

      {abierto && (
        <div className="absolute right-0 top-10 z-50 w-80 rounded-xl border bg-white shadow-xl">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <span className="text-sm font-semibold text-gray-700">Notificaciones</span>
            {noLeidas > 0 && (
              <button onClick={marcarTodasLeidas} className="text-xs text-blue-600 hover:underline">
                Marcar todas leídas
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {notificaciones.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-gray-400">Sin notificaciones</p>
            ) : (
              notificaciones.map((n) => (
                <button
                  key={n.id}
                  onClick={() => marcarLeida(n.id)}
                  className={`flex w-full gap-3 px-4 py-3 text-left text-sm transition hover:bg-gray-50 ${
                    n.leida ? 'opacity-60' : ''
                  }`}
                >
                  <span className="mt-0.5 shrink-0">{ICONOS_TIPO[n.tipo] || '📌'}</span>
                  <div className="min-w-0 flex-1">
                    <p className={`truncate font-medium ${n.leida ? 'text-gray-500' : 'text-gray-800'}`}>
                      {n.titulo}
                    </p>
                    <p className="truncate text-gray-400">{n.cuerpo}</p>
                    <p className="mt-0.5 text-[10px] text-gray-300">
                      {new Date(n.timestamp).toLocaleString('es-MX')}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
