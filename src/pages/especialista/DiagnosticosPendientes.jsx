import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useSocket } from '../../contexts/SocketContext'
import { obtenerDiagnosticosPendientes } from '../../services/diagnosticosApi'
import NotificationBell from '../../components/NotificationBell'

const estados = [
  { value: '', label: 'Todos' },
  { value: 'en_revision', label: 'En revisión' },
  { value: 'informacion_adicional_requerida', label: 'Info. requerida' },
  { value: 'validado', label: 'Validado' },
  { value: 'rechazado', label: 'Rechazado' },
]

const coloresEstado = {
  en_revision: 'bg-yellow-100 text-yellow-700',
  informacion_adicional_requerida: 'bg-orange-100 text-orange-700',
  validado: 'bg-green-100 text-green-700',
  rechazado: 'bg-red-100 text-red-700',
}

const etiquetaEstado = {
  en_revision: 'En revisión',
  informacion_adicional_requerida: 'Info. requerida',
  validado: 'Validado',
  rechazado: 'Rechazado',
}

export default function DiagnosticosPendientes() {
  const { user, logout } = useAuth()
  const { pendientesCount, conectado } = useSocket()
  const navigate = useNavigate()
  const [lista, setLista] = useState([])
  const [filtroEstado, setFiltroEstado] = useState('')
  const [busqueda, setBusqueda] = useState('')

  const cargar = useCallback(async () => {
    const data = await obtenerDiagnosticosPendientes()
    setLista(data)
  }, [])

  useEffect(() => { cargar() }, [cargar])

  /* Recargar periódicamente si polling está activo */
  useEffect(() => {
    if (conectado) return
    const id = setInterval(cargar, 10000)
    return () => clearInterval(id)
  }, [conectado, cargar])

  const filtrados = lista.filter((d) => {
    if (filtroEstado && d.estado !== filtroEstado) return false
    if (busqueda) {
      const q = busqueda.toLowerCase()
      if (!d.proyecto.toLowerCase().includes(q) && !d.cliente.nombre.toLowerCase().includes(q)) return false
    }
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center justify-between bg-white px-8 py-4 shadow">
        <h1 className="text-xl font-bold text-gray-800">
          Diagnósticos Pendientes
          {pendientesCount > 0 && (
            <span className="ml-2 rounded-full bg-blue-100 px-2 py-0.5 text-sm text-blue-700">{pendientesCount}</span>
          )}
        </h1>
        <div className="flex items-center gap-4">
          <NotificationBell />
          <span className={`text-xs ${conectado ? 'text-green-500' : 'text-yellow-500'}`}>
            {conectado ? '● En vivo' : '● Polling'}
          </span>
          <span className="text-sm text-gray-600">{user?.nombre}</span>
          <button onClick={logout} className="rounded-lg bg-red-500 px-4 py-1 text-sm text-white hover:bg-red-600">
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Filtros */}
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <input
            type="text"
            placeholder="Buscar por proyecto o cliente..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="min-w-0 flex-1 rounded-lg border px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="rounded-lg border px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            {estados.map((e) => (
              <option key={e.value} value={e.value}>{e.label}</option>
            ))}
          </select>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto rounded-lg border bg-white shadow">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="px-6 py-3 font-medium">Proyecto</th>
                <th className="px-6 py-3 font-medium">Cliente</th>
                <th className="px-6 py-3 font-medium">Fecha de envío</th>
                <th className="px-6 py-3 font-medium">Estado</th>
                <th className="px-6 py-3 font-medium">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtrados.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-400">
                    No se encontraron diagnósticos
                  </td>
                </tr>
              ) : (
                filtrados.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-800">{d.proyecto}</td>
                    <td className="px-6 py-4 text-gray-600">{d.cliente.nombre}</td>
                    <td className="px-6 py-4 text-gray-500">{d.fechaEnvio}</td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${coloresEstado[d.estado] || 'bg-gray-100 text-gray-600'}`}>
                        {etiquetaEstado[d.estado] || d.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => navigate(`/especialista/revisar/${d.id}`)}
                        className="rounded bg-blue-600 px-4 py-1.5 text-xs text-white hover:bg-blue-700"
                      >
                        Revisar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
