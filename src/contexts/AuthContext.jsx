import { createContext, useContext, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { trackEvent } from '../services/analytics'

const AuthContext = createContext(null)

/* -- MOCK: reemplazar con llamadas reales a api cuando exista backend -- */
const MOCK_USERS = [
  { nombre: 'Santiago Acosta Sotelo', email: 'santiagoacostastl@gmail.com', password: 'todoaccesible123', rol: 'cliente' },
  { nombre: 'Dr. Ernesto López', email: 'especialista@test.com', password: 'admin123', rol: 'especialista' },
  { nombre: 'Admin Sistema', email: 'admin@test.com', password: 'admin123', rol: 'admin' },
]

function simularAsync(ms = 600) {
  return new Promise((r) => setTimeout(r, ms))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const login = useCallback(async (email, password) => {
    setLoading(true)
    try {
      await simularAsync()
      const mock = MOCK_USERS.find((u) => u.email === email && u.password === password)
      if (!mock) throw new Error('Credenciales inválidas')
      const userData = { nombre: mock.nombre, email: mock.email, rol: mock.rol }
      localStorage.setItem('token', 'mock-token-123')
      localStorage.setItem('user', JSON.stringify(userData))
      setUser(userData)
      trackEvent('InicioSesion', { rol: userData.rol, email: userData.email })
      const destino = { especialista: '/especialista', admin: '/admin/dashboard' }
      navigate(destino[userData.rol] || '/cliente')
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }, [navigate])

  const register = useCallback(async (datos) => {
    setLoading(true)
    try {
      await simularAsync()
      const userData = { nombre: datos.nombre, email: datos.email, rol: datos.rol || 'cliente' }
      localStorage.setItem('token', 'mock-token-456')
      localStorage.setItem('user', JSON.stringify(userData))
      setUser(userData)
      trackEvent('Registro', { rol: userData.rol, email: userData.email })
      const destino = { especialista: '/especialista', admin: '/admin/dashboard' }
      navigate(destino[userData.rol] || '/cliente')
    } finally {
      setLoading(false)
    }
  }, [navigate])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    navigate('/login')
  }, [navigate])

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
