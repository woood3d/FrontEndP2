import { useEffect, useRef, useState, useCallback } from 'react'
import { io } from 'socket.io-client'
import { useAuth } from '../contexts/AuthContext'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000'
const POLL_INTERVAL = 10000

export default function useWebSocket(eventHandlers = {}) {
  const { user } = useAuth()
  const socketRef = useRef(null)
  const pollingRef = useRef(null)
  const [conectado, setConectado] = useState(false)
  const handlersRef = useRef(eventHandlers)
  handlersRef.current = eventHandlers

  /* ─── WebSocket ─── */
  useEffect(() => {
    if (!user) return

    const token = localStorage.getItem('token')
    const socket = io(SOCKET_URL, {
      auth: { token },
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 2000,
      reconnectionDelayMax: 10000,
    })

    socket.on('connect', () => setConectado(true))
    socket.on('disconnect', () => setConectado(false))
    socket.on('connect_error', () => setConectado(false))

    /* Registrar event handlers dinámicos */
    const eventos = [
      'nuevo_diagnostico_pendiente',
      'info_requerida',
      'diagnostico_validado',
      'resultado_final_listo',
      'respuesta_recibida',
    ]
    eventos.forEach((ev) => {
      socket.on(ev, (data) => {
        handlersRef.current[ev]?.(data)
      })
    })

    socketRef.current = socket
    return () => {
      socket.disconnect()
      socketRef.current = null
    }
  }, [user])

  /* ─── Fallback polling si no hay conexión ─── */
  const [pollingActivo, setPollingActivo] = useState(false)

  useEffect(() => {
    if (!user) return

    const check = () => {
      if (!socketRef.current?.connected) {
        setPollingActivo(true)
        handlersRef.current.polling?.()
      } else {
        setPollingActivo(false)
      }
    }

    const intervalo = setInterval(check, POLL_INTERVAL)
    return () => clearInterval(intervalo)
  }, [user])

  const emit = useCallback((evento, datos) => {
    socketRef.current?.emit(evento, datos)
  }, [])

  return { socket: socketRef.current, conectado, emit, pollingActivo }
}
