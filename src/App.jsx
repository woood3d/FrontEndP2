import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import ClienteDashboard from './pages/ClienteDashboard'
import NuevoDiagnostico from './pages/cliente/NuevoDiagnostico'
import EspecialistaDashboard from './pages/EspecialistaDashboard'
import DiagnosticosPendientes from './pages/especialista/DiagnosticosPendientes'
import RevisarDiagnostico from './pages/especialista/RevisarDiagnostico'
import DashboardAdmin from './pages/admin/DashboardAdmin'
import UsuariosAdmin from './pages/admin/UsuariosAdmin'
import LicenciasAdmin from './pages/admin/LicenciasAdmin'

function HomeRedirect() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  const destino = { especialista: '/especialista', admin: '/admin/dashboard' }
  return <Navigate to={destino[user.rol] || '/cliente'} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/cliente" element={
        <PrivateRoute rol="cliente"><ClienteDashboard /></PrivateRoute>
      } />
      <Route path="/cliente/nuevo-diagnostico" element={
        <PrivateRoute rol="cliente"><NuevoDiagnostico /></PrivateRoute>
      } />
      <Route path="/especialista" element={
        <PrivateRoute rol="especialista"><EspecialistaDashboard /></PrivateRoute>
      } />
      <Route path="/especialista/diagnosticos-pendientes" element={
        <PrivateRoute rol="especialista"><DiagnosticosPendientes /></PrivateRoute>
      } />
      <Route path="/especialista/revisar/:diagnosticoId" element={
        <PrivateRoute rol="especialista"><RevisarDiagnostico /></PrivateRoute>
      } />
      <Route path="/admin/dashboard" element={
        <PrivateRoute rol="admin"><DashboardAdmin /></PrivateRoute>
      } />
      <Route path="/admin/usuarios" element={
        <PrivateRoute rol="admin"><UsuariosAdmin /></PrivateRoute>
      } />
      <Route path="/admin/licencias" element={
        <PrivateRoute rol="admin"><LicenciasAdmin /></PrivateRoute>
      } />
    </Routes>
  )
}
