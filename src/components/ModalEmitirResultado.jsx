import { useState } from 'react'

export default function ModalEmitirResultado({ abierto, onCerrar, onEnviar, porcentajeInicial }) {
  const [porcentaje, setPorcentaje] = useState(porcentajeInicial ?? 50)
  const [recomendaciones, setRecomendaciones] = useState('')

  if (!abierto) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    onEnviar({ porcentaje: Number(porcentaje), recomendaciones: recomendaciones.trim() })
  }

  const rangoColor =
    porcentaje >= 80 ? 'text-green-600' :
    porcentaje >= 50 ? 'text-yellow-600' :
    'text-red-600'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl">
        <h2 className="mb-2 text-lg font-bold text-gray-800">Emitir resultado final</h2>
        <p className="mb-4 text-sm text-gray-500">
          Define el porcentaje de accesibilidad y agrega recomendaciones finales.
          El diagnóstico quedará cerrado y se notificará al cliente.
        </p>
        <form onSubmit={handleSubmit}>
          <label className="mb-1 block text-sm font-medium text-gray-600">Porcentaje de accesibilidad</label>
          <div className="mb-2 flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={100}
              value={porcentaje}
              onChange={(e) => setPorcentaje(e.target.value)}
              className="flex-1 accent-blue-600"
            />
            <span className={`text-xl font-bold ${rangoColor}`}>{porcentaje}%</span>
          </div>

          <label className="mb-1 block text-sm font-medium text-gray-600">Recomendaciones finales</label>
          <textarea
            autoFocus
            rows={5}
            value={recomendaciones}
            onChange={(e) => setRecomendaciones(e.target.value)}
            placeholder="Escribe las recomendaciones finales para el cliente..."
            className="w-full resize-none rounded-lg border px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />

          <div className="mt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => { setPorcentaje(50); setRecomendaciones(''); onCerrar() }}
              className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!recomendaciones.trim()}
              className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              Emitir resultado final
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
