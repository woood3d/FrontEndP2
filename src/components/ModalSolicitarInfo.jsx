import { useState } from 'react'
import { categorias } from '../data/categoriasMock'

const MENSAJES_PREDEFINIDOS = [
  { label: 'Fotos insuficientes', texto: 'Favor de proporcionar fotografías adicionales desde diferentes ángulos para evaluar correctamente esta área.' },
  { label: 'Medidas faltantes', texto: 'Se requieren las medidas exactas (ancho, alto, profundidad) de los elementos evaluados.' },
  { label: 'Documentación incompleta', texto: 'Falta documentación complementaria como planos o croquis del inmueble.' },
  { label: 'Personalizado', texto: '' },
]

export default function ModalSolicitarInfo({ abierto, onCerrar, onEnviar, categoriasDisponibles }) {
  const [mensaje, setMensaje] = useState('')
  const [preguntasSeleccionadas, setPreguntasSeleccionadas] = useState([])
  const [plantilla, setPlantilla] = useState('')

  if (!abierto) return null

  const handlePlantilla = (e) => {
    const texto = e.target.value
    setPlantilla(texto)
    setMensaje(texto)
  }

  const togglePregunta = (pregId) => {
    setPreguntasSeleccionadas((prev) =>
      prev.includes(pregId) ? prev.filter((id) => id !== pregId) : [...prev, pregId]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!mensaje.trim()) return
    const textosPregs = preguntasSeleccionadas
      .map((id) => {
        for (const cat of categoriasDisponibles || categorias) {
          const p = cat.preguntas.find((q) => q.id === id)
          if (p) return `• ${p.texto}`
        }
        return null
      })
      .filter(Boolean)

    onEnviar({
      mensaje: mensaje.trim(),
      preguntas: textosPregs,
    })
    setMensaje('')
    setPreguntasSeleccionadas([])
    setPlantilla('')
  }

  const handleCerrar = () => {
    setMensaje('')
    setPreguntasSeleccionadas([])
    setPlantilla('')
    onCerrar()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-xl flex-col rounded-xl bg-white shadow-2xl">
        <div className="shrink-0 p-6 pb-2">
          <h2 className="text-lg font-bold text-gray-800">Solicitar información adicional</h2>
          <p className="mt-1 text-sm text-gray-500">
            Selecciona las preguntas que requieren atención y escribe un mensaje para el cliente.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="overflow-y-auto px-6 pb-4">
            {/* Plantillas */}
            <label className="mb-1 block text-sm font-medium text-gray-600">Mensaje predefinido</label>
            <select
              value={plantilla}
              onChange={handlePlantilla}
              className="mb-3 w-full rounded-lg border px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="">Seleccionar...</option>
              {MENSAJES_PREDEFINIDOS.map((m) => (
                <option key={m.label} value={m.texto}>{m.label}</option>
              ))}
            </select>

            {/* Mensaje personalizado */}
            <label className="mb-1 block text-sm font-medium text-gray-600">Mensaje personalizado</label>
            <textarea
              rows={3}
              value={mensaje}
              onChange={(e) => { setMensaje(e.target.value); setPlantilla('') }}
              placeholder="Escribe el mensaje para el cliente..."
              className="mb-4 w-full resize-none rounded-lg border px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            {/* Selección de preguntas */}
            <label className="mb-2 block text-sm font-medium text-gray-600">
              Preguntas que requieren atención adicional
            </label>
            <div className="max-h-48 space-y-1 overflow-y-auto rounded-lg border p-2">
              {(categoriasDisponibles || categorias).map((cat) => (
                <div key={cat.id}>
                  <p className="px-2 py-1 text-xs font-semibold text-gray-500">{cat.nombre}</p>
                  {cat.preguntas.map((p) => {
                    const sel = preguntasSeleccionadas.includes(p.id)
                    return (
                      <label
                        key={p.id}
                        className={`flex cursor-pointer items-start gap-2 rounded px-2 py-1.5 text-xs ${
                          sel ? 'bg-blue-50 text-blue-800' : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={sel}
                          onChange={() => togglePregunta(p.id)}
                          className="mt-0.5 accent-blue-600"
                        />
                        {p.texto}
                      </label>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t px-6 py-4">
            <button
              type="button"
              onClick={handleCerrar}
              className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!mensaje.trim()}
              className="rounded-lg bg-yellow-600 px-4 py-2 text-sm text-white hover:bg-yellow-700 disabled:opacity-50"
            >
              Enviar solicitud
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
