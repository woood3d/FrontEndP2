import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { categorias, tiposInmueble } from '../../data/categoriasMock'
import PreguntaCard from '../../components/PreguntaCard'
import { trackEvent } from '../../services/analytics'
import {
  guardarBorrador,
  cargarBorrador,
  limpiarBorrador,
  STORAGE_KEY,
} from '../../utils/borradorStorage'

const estadoInicial = {
  paso: 1,
  datosGenerales: { nombre: '', direccion: '', tipo: '', fecha: '' },
  respuestas: {},
  fotos: {},
}

export default function NuevoDiagnostico() {
  const navigate = useNavigate()
  const [form, setForm] = useState(() => cargarBorrador() || estadoInicial)
  const [acordeonAbierto, setAcordeonAbierto] = useState(null)
  const [enviado, setEnviado] = useState(false)

  useEffect(() => {
    guardarBorrador(form)
  }, [form])

  const actualizar = useCallback((patch) => {
    setForm((prev) => ({ ...prev, ...patch }))
  }, [])

  // --- Step 1 handlers ---
  const handleDatoGenerales = (campo, valor) => {
    actualizar({
      datosGenerales: { ...form.datosGenerales, [campo]: valor },
    })
  }

  // --- Step 2 handlers ---
  const handleRespuesta = (preguntaId, valor) => {
    actualizar({
      respuestas: { ...form.respuestas, [preguntaId]: valor },
    })
  }

  const handleFotos = (preguntaId, imagenes) => {
    const sinBlob = imagenes.map(({ archivo, url, ...rest }) => ({
      ...rest,
      nombre: archivo?.name || rest.nombre,
    }))
    actualizar({
      fotos: { ...form.fotos, [preguntaId]: sinBlob },
    })
  }

  const toggleAcordeon = (catId) => {
    setAcordeonAbierto((prev) => (prev === catId ? null : catId))
  }

  // --- Navigation ---
  const siguiente = () => actualizar({ paso: form.paso + 1 })
  const anterior = () => actualizar({ paso: form.paso - 1 })

  const handleEnviar = () => {
    limpiarBorrador()
    trackEvent('DiagnosticoCompletado', {
      tipo: form.datosGenerales.tipo,
      categoriasRespondidas: Object.keys(form.respuestas).length,
    })
    setEnviado(true)
  }

  if (enviado) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="rounded-xl bg-white p-10 text-center shadow-lg">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-600">
            ✓
          </div>
          <h2 className="text-xl font-bold text-gray-800">Diagnóstico enviado</h2>
          <p className="mt-2 text-gray-500">Tu diagnóstico ha sido registrado correctamente.</p>
          <button
            onClick={() => navigate('/cliente')}
            className="mt-6 rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center justify-between bg-white px-8 py-4 shadow">
        <h1 className="text-lg font-bold text-gray-800">Nuevo Diagnóstico</h1>
        <button
          onClick={() => navigate('/cliente')}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          ← Salir
        </button>
      </header>

      {/* Progress bar */}
      <div className="mx-auto mt-6 max-w-3xl px-4">
        <div className="mb-6 flex items-center gap-2">
          {['Datos generales', 'Categorías', 'Resumen'].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  form.paso === i + 1
                    ? 'bg-blue-600 text-white'
                    : form.paso > i + 1
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                }`}
              >
                {form.paso > i + 1 ? '✓' : i + 1}
              </span>
              <span
                className={`hidden text-sm sm:inline ${form.paso === i + 1 ? 'font-semibold text-blue-700' : 'text-gray-500'}`}
              >
                {label}
              </span>
              {i < 2 && <div className="h-0.5 w-8 bg-gray-200 sm:w-16" />}
            </div>
          ))}
        </div>

        {/* STEP 1 – Datos generales */}
        {form.paso === 1 && (
          <section className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 text-lg font-semibold text-gray-800">Datos generales del inmueble</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-600">Nombre del inmueble</label>
                <input
                  type="text"
                  value={form.datosGenerales.nombre}
                  onChange={(e) => handleDatoGenerales('nombre', e.target.value)}
                  className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-600">Tipo de inmueble</label>
                <select
                  value={form.datosGenerales.tipo}
                  onChange={(e) => handleDatoGenerales('tipo', e.target.value)}
                  className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="">Seleccionar...</option>
                  {tiposInmueble.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium text-gray-600">Dirección</label>
                <input
                  type="text"
                  value={form.datosGenerales.direccion}
                  onChange={(e) => handleDatoGenerales('direccion', e.target.value)}
                  className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-600">Fecha de inspección</label>
                <input
                  type="date"
                  value={form.datosGenerales.fecha}
                  onChange={(e) => handleDatoGenerales('fecha', e.target.value)}
                  className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={siguiente} className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700">
                Siguiente →
              </button>
            </div>
          </section>
        )}

        {/* STEP 2 – Categorías con acordeones */}
        {form.paso === 2 && (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-gray-800">Categorías de accesibilidad</h2>
            {categorias.map((cat) => {
              const abierto = acordeonAbierto === cat.id
              const respCat = cat.preguntas.filter((p) => form.respuestas[p.id])
              const completada = respCat.length === cat.preguntas.length
              return (
                <div key={cat.id} className="rounded-xl border bg-white shadow-sm">
                  <button
                    type="button"
                    onClick={() => toggleAcordeon(cat.id)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left"
                  >
                    <div>
                      <span className="font-semibold text-gray-800">{cat.nombre}</span>
                      <span className="ml-2 text-xs text-gray-400">{cat.descripcion}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {completada && (
                        <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">Completa</span>
                      )}
                      <span className="text-gray-400">{abierto ? '▲' : '▼'}</span>
                    </div>
                  </button>
                  {abierto && (
                    <div className="space-y-3 border-t px-6 py-4">
                      {cat.preguntas.map((p) => (
                        <PreguntaCard
                          key={p.id}
                          pregunta={p}
                          valor={form.respuestas[p.id] || ''}
                          onRespuesta={handleRespuesta}
                          fotos={form.fotos}
                          onFotos={handleFotos}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
            <div className="flex justify-between pt-4">
              <button onClick={anterior} className="rounded-lg border px-6 py-2 text-gray-600 hover:bg-gray-100">
                ← Anterior
              </button>
              <button onClick={siguiente} className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700">
                Revisar diagnóstico →
              </button>
            </div>
          </section>
        )}

        {/* STEP 3 – Resumen */}
        {form.paso === 3 && (
          <section className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Resumen del diagnóstico</h2>

            <div className="rounded-xl bg-white p-6 shadow">
              <h3 className="mb-3 font-semibold text-gray-700">Datos del inmueble</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-gray-500">Nombre:</span><span>{form.datosGenerales.nombre}</span>
                <span className="text-gray-500">Dirección:</span><span>{form.datosGenerales.direccion}</span>
                <span className="text-gray-500">Tipo:</span><span>{form.datosGenerales.tipo}</span>
                <span className="text-gray-500">Fecha:</span><span>{form.datosGenerales.fecha}</span>
              </div>
            </div>

            {categorias.map((cat) => {
              const preguntasRespondidas = cat.preguntas.filter((p) => form.respuestas[p.id])
              if (preguntasRespondidas.length === 0) return null
              return (
                <div key={cat.id} className="rounded-xl bg-white p-6 shadow">
                  <h3 className="mb-3 font-semibold text-gray-700">{cat.nombre}</h3>
                  <div className="space-y-2 text-sm">
                    {preguntasRespondidas.map((p) => (
                      <div key={p.id} className="flex items-start justify-between rounded bg-gray-50 p-3">
                        <span className="flex-1 text-gray-700">{p.texto}</span>
                        <span className={`ml-4 shrink-0 rounded-full px-3 py-0.5 text-xs font-medium ${
                          form.respuestas[p.id] === 'Sí' ? 'bg-green-100 text-green-700' :
                          form.respuestas[p.id] === 'No' ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {form.respuestas[p.id]}
                        </span>
                      </div>
                    ))}
                    {form.fotos && Object.keys(form.fotos).some((k) => cat.preguntas.some((p) => p.id === k)) && (
                      <p className="text-xs text-gray-400">
                        Fotos adjuntas: {Object.entries(form.fotos)
                          .filter(([k]) => cat.preguntas.some((p) => p.id === k))
                          .reduce((sum, [, arr]) => sum + arr.length, 0)} archivo(s)
                      </p>
                    )}
                  </div>
                </div>
              )
            })}

            <div className="flex justify-between pb-8">
              <button onClick={anterior} className="rounded-lg border px-6 py-2 text-gray-600 hover:bg-gray-100">
                ← Anterior
              </button>
              <button onClick={handleEnviar} className="rounded-lg bg-green-600 px-8 py-2 text-white hover:bg-green-700">
                Enviar diagnóstico
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
