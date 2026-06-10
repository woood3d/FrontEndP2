import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useSocket } from '../contexts/SocketContext'
import NotificationBell from '../components/NotificationBell'

const diagnosticosMock = [
  { id: 1, nombre: 'Casa habitación Av. Reforma', estado: 'Validado', fecha: '2026-05-20', tipo: 'Casa habitación' },
  { id: 2, nombre: 'Oficina corporativa Polanco', estado: 'En revisión', fecha: '2026-05-10', tipo: 'Edificio de oficinas' },
  { id: 3, nombre: 'Local comercial Condesa', estado: 'Borrador', fecha: '2026-05-01', tipo: 'Local comercial' },
  { id: 4, nombre: 'Restaurante Insurgentes', estado: 'Enviado', fecha: '2026-04-28', tipo: 'Restaurante' },
]

const coloresEstado = {
  Borrador: 'bg-gray-100 text-gray-700',
  Enviado: 'bg-blue-100 text-blue-700',
  'En revisión': 'bg-yellow-100 text-yellow-700',
  Validado: 'bg-green-100 text-green-700',
  Rechazado: 'bg-red-100 text-red-700',
}

export default function ClienteDashboard() {
  const { user, logout } = useAuth()
  const { conectado } = useSocket()
  const navigate = useNavigate()
  const [lista] = useState(diagnosticosMock)

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center justify-between bg-white px-8 py-4 shadow">
        <h1 className="text-xl font-bold text-gray-800">Mis Diagnósticos</h1>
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

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="grid gap-4">
          {diagnosticosMock.map((d) => (
            <div key={d.id} className="rounded-lg border bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">{d.nombre}</h2>
                  <p className="text-sm text-gray-400">{d.tipo}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${coloresEstado[d.estado] || 'bg-gray-100 text-gray-600'}`}>
                  {d.estado}
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-500">Creado: {d.fecha}</p>
            </div>
          ))}
        </div>
      </main>

      <button
        onClick={() => navigate('/cliente/nuevo-diagnostico')}
        className="fixed right-6 bottom-6 flex size-14 items-center justify-center rounded-full bg-blue-600 text-2xl text-white shadow-lg hover:bg-blue-700"
        title="Nuevo diagnóstico"
      >
        +
      </button>
    </div>
  )
}
