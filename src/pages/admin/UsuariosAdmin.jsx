import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import {
  obtenerUsuarios, actualizarRolUsuario, toggleEstadoUsuario, resetearPassword,
} from '../../services/adminApi'
import Toast from '../../components/Toast'

const roles = ['cliente', 'especialista', 'admin']
const coloresRol = { cliente: 'bg-blue-100 text-blue-700', especialista: 'bg-purple-100 text-purple-700', admin: 'bg-red-100 text-red-700' }

export default function UsuariosAdmin() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [usuarios, setUsuarios] = useState([])
  const [filtroRol, setFiltroRol] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('')
  const [toast, setToast] = useState({ mensaje: '', tipo: 'exito' })

  useEffect(() => { obtenerUsuarios().then(setUsuarios) }, [])

  const handleCambiarRol = async (id, nuevoRol) => {
    const u = await actualizarRolUsuario(id, nuevoRol)
    setUsuarios((prev) => prev.map((x) => (x.id === id ? u : x)))
    setToast({ mensaje: `Rol actualizado a ${nuevoRol}`, tipo: 'exito' })
  }

  const handleToggleEstado = async (id) => {
    const u = await toggleEstadoUsuario(id)
    setUsuarios((prev) => prev.map((x) => (x.id === id ? u : x)))
    setToast({ mensaje: `Usuario ${u.activo ? 'activado' : 'suspendido'}`, tipo: 'info' })
  }

  const handleResetPassword = async (id) => {
    await resetearPassword(id)
    setToast({ mensaje: 'Contraseña restablecida a temp123', tipo: 'info' })
  }

  const filtrados = usuarios.filter((u) => {
    if (filtroRol && u.rol !== filtroRol) return false
    if (filtroEstado === 'activo' && !u.activo) return false
    if (filtroEstado === 'inactivo' && u.activo) return false
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Toast mensaje={toast.mensaje} tipo={toast.tipo} onCerrar={() => setToast({ mensaje: '' })} />

      <header className="flex items-center justify-between bg-white px-8 py-4 shadow">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-bold text-gray-800">Usuarios</h1>
          <nav className="flex gap-4 text-sm">
            <button onClick={() => navigate('/admin/dashboard')} className="text-gray-500 hover:text-gray-700">Dashboard</button>
            <span className="font-semibold text-blue-600">Usuarios</span>
            <button onClick={() => navigate('/admin/licencias')} className="text-gray-500 hover:text-gray-700">Licencias</button>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">{user?.nombre}</span>
          <button onClick={logout} className="rounded-lg bg-red-500 px-4 py-1 text-sm text-white hover:bg-red-600">Cerrar sesión</button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Filtros */}
        <div className="mb-4 flex flex-wrap gap-3">
          <select value={filtroRol} onChange={(e) => setFiltroRol(e.target.value)} className="rounded-lg border px-4 py-2 text-sm">
            <option value="">Todos los roles</option>
            {roles.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)} className="rounded-lg border px-4 py-2 text-sm">
            <option value="">Todos los estados</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto rounded-lg border bg-white shadow">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Rol</th>
                <th className="px-4 py-3 font-medium">Licencia</th>
                <th className="px-4 py-3 font-medium">Vencimiento</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtrados.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-800">{u.nombre}</td>
                  <td className="px-4 py-3 text-gray-500">{u.email}</td>
                  <td className="px-4 py-3">
                    <select
                      value={u.rol}
                      onChange={(e) => handleCambiarRol(u.id, e.target.value)}
                      className={`rounded-full px-3 py-0.5 text-xs font-medium ${coloresRol[u.rol] || 'bg-gray-100 text-gray-600'} cursor-pointer border-none`}
                    >
                      {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{u.tipoLicencia || '—'}</td>
                  <td className="px-4 py-3 text-gray-500">{u.fechaVencimiento || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${u.activo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {u.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => handleToggleEstado(u.id)} className="rounded border px-2 py-0.5 text-xs text-gray-600 hover:bg-gray-100">
                        {u.activo ? 'Suspender' : 'Activar'}
                      </button>
                      <button onClick={() => handleResetPassword(u.id)} className="rounded border px-2 py-0.5 text-xs text-orange-600 hover:bg-orange-50">
                        Reset pass
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
