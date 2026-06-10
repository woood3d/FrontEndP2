import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function PrivateRoute({ children, rol }) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />
  if (rol && user.rol !== rol) return <Navigate to={`/${user.rol}`} replace />

  return children
}
