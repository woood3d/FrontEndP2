import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import {
  obtenerKPIs,
  obtenerEvolucionMensual,
  obtenerDistribucionInmueble,
  obtenerCategoriasBajoCumplimiento,
  obtenerEspecialistasRevisiones,
  exportarTodo,
  enviarNotificacionGlobal,
} from '../../services/adminApi'
import {
  GraficaLineas, GraficaPastel, GraficaBarrasHorizontales, GraficaBarrasVerticales,
} from '../../components/GraficasAdmin'
import Toast from '../../components/Toast'

export default function DashboardAdmin() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [kpis, setKpis] = useState(null)
  const [evolucion, setEvolucion] = useState([])
  const [distribucion, setDistribucion] = useState([])
  const [bajoCumplimiento, setBajoCumplimiento] = useState([])
  const [especialistas, setEspecialistas] = useState([])
  const [exportando, setExportando] = useState(false)
  const [notifModal, setNotifModal] = useState(false)
  const [notifMensaje, setNotifMensaje] = useState('')
  const [toast, setToast] = useState({ mensaje: '', tipo: 'exito' })

  useEffect(() => {
    obtenerKPIs().then(setKpis)
    obtenerEvolucionMensual().then(setEvolucion)
    obtenerDistribucionInmueble().then(setDistribucion)
    obtenerCategoriasBajoCumplimiento().then(setBajoCumplimiento)
    obtenerEspecialistasRevisiones().then(setEspecialistas)
  }, [])

  const handleExportar = async () => {
    setExportando(true)
    await exportarTodo()
    setExportando(false)
    setToast({ mensaje: 'Exportación completada', tipo: 'exito' })
  }

  const handleNotificar = async () => {
    if (!notifMensaje.trim()) return
    await enviarNotificacionGlobal({ mensaje: notifMensaje.trim(), tipo: 'general' })
    setNotifMensaje('')
    setNotifModal(false)
    setToast({ mensaje: 'Notificación enviada a todos los usuarios', tipo: 'info' })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toast mensaje={toast.mensaje} tipo={toast.tipo} onCerrar={() => setToast({ mensaje: '' })} />

      <header className="flex items-center justify-between bg-white px-8 py-4 shadow">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-bold text-gray-800">Dashboard Admin</h1>
          <nav className="flex gap-4 text-sm">
            <span className="font-semibold text-blue-600">Dashboard</span>
            <button onClick={() => navigate('/admin/usuarios')} className="text-gray-500 hover:text-gray-700">Usuarios</button>
            <button onClick={() => navigate('/admin/licencias')} className="text-gray-500 hover:text-gray-700">Licencias</button>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setNotifModal(true)} className="rounded-lg border px-3 py-1 text-xs text-gray-600 hover:bg-gray-50">
            Notificar
          </button>
          <button onClick={handleExportar} disabled={exportando} className="rounded-lg border px-3 py-1 text-xs text-gray-600 hover:bg-gray-50 disabled:opacity-50">
            {exportando ? 'Exportando...' : 'Exportar todo'}
          </button>
          <span className="text-sm text-gray-600">{user?.nombre}</span>
          <button onClick={logout} className="rounded-lg bg-red-500 px-4 py-1 text-sm text-white hover:bg-red-600">Cerrar sesión</button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6">
        {/* KPIs */}
        {kpis && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Usuarios registrados', valor: kpis.totalUsuarios, color: 'bg-blue-500' },
              { label: 'Licencias activas', valor: kpis.licenciasActivas, color: 'bg-green-500' },
              { label: 'Diagnósticos este mes', valor: kpis.completadosEsteMes, color: 'bg-yellow-500' },
              { label: 'Cumplimiento promedio', valor: `${kpis.promedioCumplimiento}%`, color: 'bg-purple-500' },
            ].map((k) => (
              <div key={k.label} className="rounded-xl bg-white p-5 shadow">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{k.label}</p>
                <p className={`mt-2 text-3xl font-bold ${k.color.replace('bg-', 'text-')}`}>{k.valor}</p>
              </div>
            ))}
          </div>
        )}

        {/* Gráficas row 1 */}
        <div className="grid gap-6 lg:grid-cols-2">
          <GraficaLineas data={evolucion} dataKey="cantidad" titulo="Evolución de diagnósticos por mes" />
          <GraficaPastel data={distribucion} titulo="Distribución por tipo de inmueble" />
        </div>

        {/* Gráficas row 2 */}
        <div className="grid gap-6 lg:grid-cols-2">
          <GraficaBarrasHorizontales data={bajoCumplimiento} dataKey="cumplimiento" titulo="Top 3 categorías con menor cumplimiento" />
          <GraficaBarrasVerticales data={especialistas} dataKey="revisiones" nameKey="nombre" titulo="Especialistas con más revisiones" />
        </div>
      </main>

      {/* Modal notificación global */}
      {notifModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <h2 className="mb-2 text-lg font-bold text-gray-800">Notificación global</h2>
            <p className="mb-4 text-sm text-gray-500">Se enviará un mensaje a todos los usuarios registrados.</p>
            <textarea
              autoFocus
              rows={4}
              value={notifMensaje}
              onChange={(e) => setNotifMensaje(e.target.value)}
              placeholder="Escribe el mensaje de la notificación..."
              className="w-full resize-none rounded-lg border px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <div className="mt-4 flex justify-end gap-3">
              <button onClick={() => { setNotifModal(false); setNotifMensaje('') }} className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
                Cancelar
              </button>
              <button onClick={handleNotificar} disabled={!notifMensaje.trim()} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50">
                Enviar notificación
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
