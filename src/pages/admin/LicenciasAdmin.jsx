import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { obtenerLicencias, generarLicencia } from '../../services/adminApi'
import Toast from '../../components/Toast'

export default function LicenciasAdmin() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [licencias, setLicencias] = useState([])
  const [filtro, setFiltro] = useState('')
  const [modalAbierto, setModalAbierto] = useState(false)
  const [form, setForm] = useState({ usuario: '', email: '', tipo: 'basica', inicio: '', vencimiento: '' })
  const [toast, setToast] = useState({ mensaje: '', tipo: 'exito' })

  useEffect(() => { obtenerLicencias().then(setLicencias) }, [])

  const filtradas = licencias.filter((l) => {
    if (filtro === 'activa' && !l.activa) return false
    if (filtro === 'vencida' && l.activa) return false
    return true
  })

  const handleGenerar = async (e) => {
    e.preventDefault()
    const nueva = await generarLicencia(form)
    setLicencias((prev) => [...prev, nueva])
    setModalAbierto(false)
    setForm({ usuario: '', email: '', tipo: 'basica', inicio: '', vencimiento: '' })
    setToast({ mensaje: 'Licencia generada correctamente', tipo: 'exito' })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toast mensaje={toast.mensaje} tipo={toast.tipo} onCerrar={() => setToast({ mensaje: '' })} />

      <header className="flex items-center justify-between bg-white px-8 py-4 shadow">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-bold text-gray-800">Licencias</h1>
          <nav className="flex gap-4 text-sm">
            <button onClick={() => navigate('/admin/dashboard')} className="text-gray-500 hover:text-gray-700">Dashboard</button>
            <button onClick={() => navigate('/admin/usuarios')} className="text-gray-500 hover:text-gray-700">Usuarios</button>
            <span className="font-semibold text-blue-600">Licencias</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">{user?.nombre}</span>
          <button onClick={logout} className="rounded-lg bg-red-500 px-4 py-1 text-sm text-white hover:bg-red-600">Cerrar sesión</button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Filtros + botón */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <select value={filtro} onChange={(e) => setFiltro(e.target.value)} className="rounded-lg border px-4 py-2 text-sm">
            <option value="">Todas</option>
            <option value="activa">Activas</option>
            <option value="vencida">Vencidas</option>
          </select>
          <button onClick={() => setModalAbierto(true)} className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700">
            + Generar licencia
          </button>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto rounded-lg border bg-white shadow">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="px-4 py-3 font-medium">Usuario</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Tipo</th>
                <th className="px-4 py-3 font-medium">Inicio</th>
                <th className="px-4 py-3 font-medium">Vencimiento</th>
                <th className="px-4 py-3 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtradas.map((l) => (
                <tr key={l.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-800">{l.usuario}</td>
                  <td className="px-4 py-3 text-gray-500">{l.email}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-3 py-0.5 text-xs font-medium ${
                      l.tipo === 'premium' ? 'bg-yellow-100 text-yellow-700' :
                      l.tipo === 'profesional' ? 'bg-purple-100 text-purple-700' :
                      l.tipo === 'basica' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>{l.tipo}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{l.inicio}</td>
                  <td className="px-4 py-3 text-gray-600">{l.vencimiento}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${l.activa ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {l.activa ? 'Activa' : 'Vencida'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Modal generar licencia */}
      {modalAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={handleGenerar} className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <h2 className="mb-4 text-lg font-bold text-gray-800">Generar licencia</h2>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600">Nombre del usuario</label>
                <input required value={form.usuario} onChange={(e) => setForm({ ...form, usuario: e.target.value })} className="w-full rounded-lg border px-4 py-2 text-sm" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600">Email</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-lg border px-4 py-2 text-sm" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-600">Tipo</label>
                <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} className="w-full rounded-lg border px-4 py-2 text-sm">
                  <option value="gratuita">Gratuita</option>
                  <option value="basica">Básica</option>
                  <option value="profesional">Profesional</option>
                  <option value="premium">Premium</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-600">Inicio</label>
                  <input required type="date" value={form.inicio} onChange={(e) => setForm({ ...form, inicio: e.target.value })} className="w-full rounded-lg border px-4 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-600">Vencimiento</label>
                  <input required type="date" value={form.vencimiento} onChange={(e) => setForm({ ...form, vencimiento: e.target.value })} className="w-full rounded-lg border px-4 py-2 text-sm" />
                </div>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button type="button" onClick={() => setModalAbierto(false)} className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">Cancelar</button>
              <button type="submit" className="rounded-lg bg-blue-600 px-5 py-2 text-sm text-white hover:bg-blue-700">Generar</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
