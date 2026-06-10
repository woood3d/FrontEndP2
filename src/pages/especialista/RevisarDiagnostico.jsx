import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  obtenerDiagnosticoPorId,
  iniciarRevision,
  validarDiagnostico,
  solicitarInformacion,
  emitirResultadoFinal,
  rechazarDiagnostico,
} from '../../services/diagnosticosApi'
import { categorias } from '../../data/categoriasMock'
import GaleriaFotos from '../../components/GaleriaFotos'
import TimelineRevisiones from '../../components/TimelineRevisiones'
import ModalSolicitarInfo from '../../components/ModalSolicitarInfo'
import ModalEmitirResultado from '../../components/ModalEmitirResultado'
import Toast from '../../components/Toast'

/* ─── Helpers ─── */
const coloresValor = {
  Sí: 'bg-green-100 text-green-700',
  No: 'bg-red-100 text-red-700',
  'No aplica': 'bg-gray-100 text-gray-600',
}

const colorEstado = {
  en_revision: 'bg-yellow-100 text-yellow-700',
  informacion_adicional_requerida: 'bg-orange-100 text-orange-700',
  validado: 'bg-blue-100 text-blue-700',
  resultado_final_emitido: 'bg-emerald-100 text-emerald-700',
  rechazado: 'bg-red-100 text-red-700',
}

const etiquetaEstado = {
  en_revision: 'En revisión',
  informacion_adicional_requerida: 'Info. requerida',
  validado: 'Validado',
  resultado_final_emitido: 'Resultado final emitido',
  rechazado: 'Rechazado',
}

const ACCIONES_CHECKLIST = {
  en_revision: { respuestas: true, fotos: false, emitir: false },
  informacion_adicional_requerida: { respuestas: true, fotos: false, emitir: false },
  validado: { respuestas: true, fotos: true, emitir: false },
  resultado_final_emitido: { respuestas: true, fotos: true, emitir: true },
  rechazado: { respuestas: false, fotos: false, emitir: false },
}

export default function RevisarDiagnostico() {
  const { diagnosticoId } = useParams()
  const navigate = useNavigate()
  const [diagnostico, setDiagnostico] = useState(null)
  const [loading, setLoading] = useState(true)
  const [accionando, setAccionando] = useState(false)
  const [observacionGeneral, setObservacionGeneral] = useState('')

  const [solicitarInfoAbierto, setSolicitarInfoAbierto] = useState(false)
  const [emitirResultadoAbierto, setEmitirResultadoAbierto] = useState(false)
  const [modalRechazo, setModalRechazo] = useState(false)
  const [motivoRechazo, setMotivoRechazo] = useState('')

  const [toast, setToast] = useState({ mensaje: '', tipo: 'exito' })

  const showToast = (mensaje, tipo = 'exito') => setToast({ mensaje, tipo })

  const cargarDiagnostico = useCallback(async () => {
    setLoading(true)
    try {
      const d = await obtenerDiagnosticoPorId(diagnosticoId)
      setDiagnostico(d)
    } catch {
      navigate('/especialista')
    } finally {
      setLoading(false)
    }
  }, [diagnosticoId, navigate])

  useEffect(() => { cargarDiagnostico() }, [cargarDiagnostico])

  /* Al abrir la revisión por primera vez */
  const handleIniciar = useCallback(async () => {
    if (diagnostico?.estado !== 'en_revision') return
    setAccionando(true)
    try {
      const actualizado = await iniciarRevision(diagnosticoId)
      setDiagnostico(actualizado)
    } finally {
      setAccionando(false)
    }
  }, [diagnostico, diagnosticoId])

  useEffect(() => {
    if (diagnostico && diagnostico.estado === 'en_revision') {
      handleIniciar()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diagnostico?.id])

  /* Auditoría visual: qué está completado */
  const checklist = ACCIONES_CHECKLIST[diagnostico?.estado] || { respuestas: false, fotos: false, emitir: false }

  /* Acciones */
  const handleValidar = useCallback(async () => {
    setAccionando(true)
    try {
      const actualizado = await validarDiagnostico(diagnosticoId, { observacionGeneral: observacionGeneral.trim() })
      setDiagnostico(actualizado)
      showToast('Diagnóstico validado correctamente', 'exito')
    } finally {
      setAccionando(false)
    }
  }, [diagnosticoId, observacionGeneral])

  const handleSolicitarInfo = useCallback(async ({ mensaje, preguntas }) => {
    setAccionando(true)
    try {
      const actualizado = await solicitarInformacion(diagnosticoId, { mensaje, preguntas })
      setDiagnostico(actualizado)
      setSolicitarInfoAbierto(false)
      showToast('Solicitud de información enviada al cliente', 'info')
    } finally {
      setAccionando(false)
    }
  }, [diagnosticoId])

  const handleEmitirResultado = useCallback(async ({ porcentaje, recomendaciones }) => {
    setAccionando(true)
    try {
      const actualizado = await emitirResultadoFinal(diagnosticoId, { porcentaje, recomendaciones })
      setDiagnostico(actualizado)
      setEmitirResultadoAbierto(false)
      showToast('Resultado final emitido', 'exito')
    } finally {
      setAccionando(false)
    }
  }, [diagnosticoId])

  const handleRechazar = useCallback(async () => {
    if (!motivoRechazo.trim()) return
    setAccionando(true)
    try {
      const actualizado = await rechazarDiagnostico(diagnosticoId, motivoRechazo.trim())
      setDiagnostico(actualizado)
      setModalRechazo(false)
      setMotivoRechazo('')
      showToast('Diagnóstico rechazado', 'error')
    } finally {
      setAccionando(false)
    }
  }, [diagnosticoId, motivoRechazo])

  /* Estados terminales donde no se muestran acciones */
  const terminal = diagnostico?.estado === 'resultado_final_emitido' || diagnostico?.estado === 'rechazado'

  /* Loading */
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-400">Cargando diagnóstico...</p>
      </div>
    )
  }

  if (!diagnostico) return null

  const { datosGenerales, respuestas, estado, historialRevision = [], resultadoFinal } = diagnostico

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toast */}
      <Toast mensaje={toast.mensaje} tipo={toast.tipo} onCerrar={() => setToast({ mensaje: '' })} />

      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 bg-white px-8 py-4 shadow">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/especialista')} className="text-sm text-gray-500 hover:text-gray-700">
            ← Volver
          </button>
          <h1 className="text-lg font-bold text-gray-800">{diagnostico.proyecto}</h1>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${colorEstado[estado] || 'bg-gray-100 text-gray-600'}`}>
          {etiquetaEstado[estado] || estado}
        </span>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-6">
        {/* ─── Checklist de acciones ─── */}
        {!terminal && (
          <section className="rounded-xl bg-white p-5 shadow">
            <h2 className="mb-3 text-sm font-semibold text-gray-700">Progreso de revisión</h2>
            <div className="flex flex-wrap gap-4">
              {[
                { key: 'respuestas', label: 'Revisar respuestas' },
                { key: 'fotos', label: 'Validar fotos' },
                { key: 'emitir', label: 'Emitir resultado' },
              ].map((item) => (
                <div key={item.key} className="flex items-center gap-2">
                  <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    checklist[item.key] ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'
                  }`}>
                    {checklist[item.key] ? '✓' : '○'}
                  </span>
                  <span className={`text-sm ${checklist[item.key] ? 'text-green-700 font-medium' : 'text-gray-500'}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ─── Datos del proyecto ─── */}
        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-3 text-base font-semibold text-gray-800">Información del proyecto</h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            <span className="text-gray-500">Nombre:</span><span className="text-gray-800">{datosGenerales.nombre}</span>
            <span className="text-gray-500">Dirección:</span><span className="text-gray-800">{datosGenerales.direccion}</span>
            <span className="text-gray-500">Tipo de inmueble:</span><span className="text-gray-800">{datosGenerales.tipo}</span>
            <span className="text-gray-500">Fecha de inspección:</span><span className="text-gray-800">{datosGenerales.fecha}</span>
            <span className="text-gray-500">Cliente:</span><span className="text-gray-800">{diagnostico.cliente.nombre}</span>
            <span className="text-gray-500">Correo:</span><span className="text-gray-800">{diagnostico.cliente.email}</span>
          </div>
        </section>

        {/* ─── Observación general ─── */}
        {!terminal && (
          <section className="rounded-xl bg-white p-6 shadow">
            <label className="mb-2 block text-sm font-semibold text-gray-700">Observación general del especialista</label>
            <textarea
              rows={2}
              value={observacionGeneral}
              onChange={(e) => setObservacionGeneral(e.target.value)}
              placeholder="Agrega una observación general que se incluirá al validar o emitir resultado..."
              className="w-full resize-none rounded-lg border px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </section>
        )}

        {/* ─── Categorías con respuestas ─── */}
        {categorias.map((cat) => {
          const preguntasConRespuesta = cat.preguntas.filter((p) => respuestas[p.id])
          if (preguntasConRespuesta.length === 0) return null
          return (
            <section key={cat.id} className="rounded-xl bg-white p-6 shadow">
              <h3 className="mb-4 text-base font-semibold text-gray-700">{cat.nombre}</h3>
              <div className="space-y-4">
                {preguntasConRespuesta.map((p) => {
                  const r = respuestas[p.id]
                  return (
                    <div key={p.id} className="rounded-lg border p-4">
                      <div className="flex items-start justify-between gap-4">
                        <p className="flex-1 text-sm text-gray-800">{p.texto}</p>
                        <span className={`shrink-0 rounded-full px-3 py-0.5 text-xs font-medium ${coloresValor[r.valor] || 'bg-gray-100 text-gray-600'}`}>
                          {r.valor}
                        </span>
                      </div>
                      {r.fotos?.length > 0 && (
                        <div className="mt-3">
                          <p className="mb-1 text-xs font-medium text-gray-500">Fotos adjuntas:</p>
                          <GaleriaFotos fotos={r.fotos} />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          )
        })}

        {/* ─── Resultado final (si ya fue emitido) ─── */}
        {resultadoFinal && (
          <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
            <h3 className="mb-3 text-base font-semibold text-emerald-800">Resultado final</h3>
            <div className="mb-3">
              <span className="text-sm text-emerald-600">Porcentaje de accesibilidad:</span>
              <span className="ml-2 text-2xl font-bold text-emerald-700">{resultadoFinal.porcentaje}%</span>
            </div>
            {resultadoFinal.recomendaciones && (
              <div>
                <span className="text-sm font-medium text-emerald-700">Recomendaciones:</span>
                <p className="mt-1 text-sm text-emerald-800">{resultadoFinal.recomendaciones}</p>
              </div>
            )}
            <p className="mt-2 text-xs text-emerald-500">
              Emitido el {new Date(resultadoFinal.fecha).toLocaleString('es-MX')}
            </p>
          </section>
        )}

        {/* ─── Motivo de rechazo ─── */}
        {estado === 'rechazado' && diagnostico.motivoRechazo && (
          <section className="rounded-xl border border-red-200 bg-red-50 p-6">
            <h3 className="mb-2 text-sm font-semibold text-red-700">Motivo de rechazo</h3>
            <p className="text-sm text-red-600">{diagnostico.motivoRechazo}</p>
          </section>
        )}

        {/* ─── Timeline de revisiones ─── */}
        <TimelineRevisiones historial={historialRevision} />

        {/* ─── Botones de acción ─── */}
        {!terminal && (
          <section className="sticky bottom-4 flex flex-wrap justify-center gap-3 rounded-xl bg-white p-4 shadow-lg">
            <button
              onClick={handleValidar}
              disabled={accionando || estado === 'validado' || estado === 'resultado_final_emitido'}
              className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {accionando ? 'Procesando...' : '✓ Validar diagnóstico'}
            </button>
            <button
              onClick={() => setSolicitarInfoAbierto(true)}
              disabled={accionando}
              className="rounded-lg bg-yellow-600 px-6 py-2 text-sm font-semibold text-white hover:bg-yellow-700 disabled:opacity-50"
            >
              Solicitar información adicional
            </button>
            <button
              onClick={() => setEmitirResultadoAbierto(true)}
              disabled={accionando || estado !== 'validado'}
              className="rounded-lg bg-emerald-600 px-6 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              Emitir resultado final
            </button>
            <button
              onClick={() => setModalRechazo(true)}
              disabled={accionando}
              className="rounded-lg border border-red-300 px-6 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              Rechazar
            </button>
          </section>
        )}
      </main>

      {/* Modales */}
      <ModalSolicitarInfo
        abierto={solicitarInfoAbierto}
        onCerrar={() => setSolicitarInfoAbierto(false)}
        onEnviar={handleSolicitarInfo}
        categoriasDisponibles={categorias}
      />
      <ModalEmitirResultado
        abierto={emitirResultadoAbierto}
        onCerrar={() => setEmitirResultadoAbierto(false)}
        onEnviar={handleEmitirResultado}
        porcentajeInicial={resultadoFinal?.porcentaje}
      />
      {modalRechazo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl">
            <h2 className="mb-2 text-lg font-bold text-gray-800">Rechazar diagnóstico</h2>
            <p className="mb-4 text-sm text-gray-500">Se notificará al cliente con el motivo de rechazo.</p>
            <label className="mb-1 block text-sm font-medium text-gray-600">Motivo de rechazo</label>
            <textarea
              autoFocus
              rows={4}
              value={motivoRechazo}
              onChange={(e) => setMotivoRechazo(e.target.value)}
              placeholder="Describe por qué se rechaza el diagnóstico..."
              className="w-full resize-none rounded-lg border px-4 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:outline-none"
            />
            <div className="mt-4 flex justify-end gap-3">
              <button onClick={() => { setModalRechazo(false); setMotivoRechazo('') }} className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
                Cancelar
              </button>
              <button onClick={handleRechazar} disabled={!motivoRechazo.trim() || accionando} className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-50">
                {accionando ? 'Rechazando...' : 'Confirmar rechazo'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
