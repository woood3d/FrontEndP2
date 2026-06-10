import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import { useAuth } from './AuthContext'
import useWebSocket from '../hooks/useWebSocket'
import { solicitarPermiso, mostrarNotificacion } from '../services/notificationService'
import { obtenerDiagnosticosPendientes } from '../services/diagnosticosApi'

const SocketContext = createContext(null)

export function SocketProvider({ children }) {
  const { user } = useAuth()
  const [notificaciones, setNotificaciones] = useState([])
  const [pendientesCount, setPendientesCount] = useState(0)
  const notifIdRef = useRef(0)

  const agregarNotificacion = useCallback((notif) => {
    notifIdRef.current += 1
    const n = { id: notifIdRef.current, leida: false, timestamp: new Date().toISOString(), ...notif }
    setNotificaciones((prev) => [n, ...prev].slice(0, 50))

    /* Push notification si la pestaña no está activa */
    if (document.hidden) {
      mostrarNotificacion({
        titulo: notif.titulo,
        cuerpo: notif.cuerpo,
        sonido: notif.importante,
      })
    }
  }, [])

  const marcarLeida = useCallback((id) => {
    setNotificaciones((prev) => prev.map((n) => (n.id === id ? { ...n, leida: true } : n)))
  }, [])

  const marcarTodasLeidas = useCallback(() => {
    setNotificaciones((prev) => prev.map((n) => ({ ...n, leida: true })))
  }, [])

  const noLeidas = notificaciones.filter((n) => !n.leida).length

  /* Handlers de eventos WebSocket */
  const eventHandlers = {
    nuevo_diagnostico_pendiente: (data) => {
      agregarNotificacion({
        titulo: 'Nuevo diagnóstico',
        cuerpo: `${data.cliente} envió "${data.proyecto}"`,
        importante: true,
        tipo: 'nuevo',
        data,
      })
      setPendientesCount((prev) => prev + 1)
    },
    info_requerida: (data) => {
      agregarNotificacion({
        titulo: 'Información requerida',
        cuerpo: data.mensaje || 'El especialista solicitó información adicional',
        importante: true,
        tipo: 'info',
        data,
      })
    },
    diagnostico_validado: (data) => {
      agregarNotificacion({
        titulo: 'Diagnóstico validado',
        cuerpo: `"${data.proyecto}" ha sido validado`,
        tipo: 'validado',
        data,
      })
    },
    resultado_final_listo: (data) => {
      agregarNotificacion({
        titulo: 'Resultado final disponible',
        cuerpo: `"${data.proyecto}" — ${data.porcentaje}% de accesibilidad`,
        importante: true,
        tipo: 'resultado',
        data,
      })
    },
    respuesta_recibida: (data) => {
      agregarNotificacion({
        titulo: 'Respuesta recibida',
        cuerpo: `${data.cliente} respondió a la solicitud de información`,
        tipo: 'respuesta',
        data,
      })
    },
    polling: async () => {
      try {
        const lista = await obtenerDiagnosticosPendientes()
        setPendientesCount(lista.filter((d) => d.estado === 'en_revision').length)
      } catch {}
    },
  }

  const { conectado, emit, pollingActivo } = useWebSocket(eventHandlers)

  /* Solicitar permiso de notificaciones al iniciar sesión */
  useEffect(() => {
    if (user) solicitarPermiso()
  }, [user])

  return (
    <SocketContext.Provider value={{
      notificaciones, noLeidas, marcarLeida, marcarTodasLeidas,
      pendientesCount, conectado, emit, pollingActivo,
    }}>
      {children}
    </SocketContext.Provider>
  )
}

export const useSocket = () => {
  const ctx = useContext(SocketContext)
  if (!ctx) throw new Error('useSocket debe usarse dentro de SocketProvider')
  return ctx
}
