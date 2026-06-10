import { diagnosticosMock } from '../data/diagnosticosMock'

const delay = (ms = 500) => new Promise((r) => setTimeout(r, ms))

let store = [...diagnosticosMock]
let idCounter = store.length + 1

/* ─── Endpoints para el especialista ─── */

export async function obtenerDiagnosticosPendientes() {
  await delay()
  return [...store]
}

export async function obtenerDiagnosticoPorId(id) {
  await delay()
  const d = store.find((d) => d.id === Number(id))
  if (!d) throw new Error('Diagnóstico no encontrado')
  return JSON.parse(JSON.stringify(d))
}

export async function iniciarRevision(id) {
  await delay()
  const d = store.find((d) => d.id === Number(id))
  if (!d) throw new Error('Diagnóstico no encontrado')
  if (d.estado === 'en_revision') return { ...d }
  d.estado = 'en_revision'
  d.historialRevision.push({
    id: idCounter++,
    accion: 'iniciar_revision',
    especialista: 'Dr. Ernesto López',
    fecha: new Date().toISOString(),
    observaciones: 'Revisión iniciada.',
  })
  notificar(`[EMAIL SIMULADO] Para: ${d.cliente.email} — Tu diagnóstico está siendo revisado.`)
  return { ...d }
}

export async function validarDiagnostico(id, { observacionGeneral = '' } = {}) {
  await delay()
  const d = store.find((d) => d.id === Number(id))
  if (!d) throw new Error('Diagnóstico no encontrado')
  d.estado = 'validado'
  d.historialRevision.push({
    id: idCounter++,
    accion: 'validar',
    especialista: 'Dr. Ernesto López',
    fecha: new Date().toISOString(),
    observaciones: observacionGeneral || 'Respuestas y fotos validadas correctamente.',
  })
  notificar(`[EMAIL SIMULADO] Para: ${d.cliente.email} — Tu diagnóstico ha sido validado.`)
  return { ...d }
}

export async function solicitarInformacion(id, { mensaje, preguntas = [] }) {
  await delay()
  const d = store.find((d) => d.id === Number(id))
  if (!d) throw new Error('Diagnóstico no encontrado')
  d.estado = 'informacion_adicional_requerida'
  const pregTexto = preguntas.length ? `\nPreguntas que requieren atención: ${preguntas.join(', ')}` : ''
  const obs = `${mensaje}${pregTexto}`
  d.historialRevision.push({
    id: idCounter++,
    accion: 'solicitar_info',
    especialista: 'Dr. Ernesto López',
    fecha: new Date().toISOString(),
    observaciones: obs,
  })
  notificar(`[EMAIL SIMULADO] Para: ${d.cliente.email}`)
  notificar(`[EMAIL SIMULADO] Asunto: Información adicional requerida — ${d.proyecto}`)
  notificar(`[EMAIL SIMULADO] Mensaje: ${mensaje}${pregTexto}`)
  return { ...d }
}

export async function emitirResultadoFinal(id, { porcentaje, recomendaciones }) {
  await delay()
  const d = store.find((d) => d.id === Number(id))
  if (!d) throw new Error('Diagnóstico no encontrado')
  d.estado = 'resultado_final_emitido'
  d.resultadoFinal = { porcentaje, recomendaciones, fecha: new Date().toISOString() }
  d.historialRevision.push({
    id: idCounter++,
    accion: 'emitir_resultado',
    especialista: 'Dr. Ernesto López',
    fecha: new Date().toISOString(),
    observaciones: `Resultado final emitido con ${porcentaje}% de accesibilidad.`,
  })
  notificar(`[EMAIL SIMULADO] Para: ${d.cliente.email}`)
  notificar(`[EMAIL SIMULADO] Asunto: Resultado final — ${d.proyecto}`)
  notificar(`[EMAIL SIMULADO] Mensaje: Tu diagnóstico ha sido completado. Calificación: ${porcentaje}%. Recomendaciones: ${recomendaciones}`)
  return { ...d }
}

export async function rechazarDiagnostico(id, motivo) {
  await delay()
  const d = store.find((d) => d.id === Number(id))
  if (!d) throw new Error('Diagnóstico no encontrado')
  d.estado = 'rechazado'
  d.motivoRechazo = motivo
  d.historialRevision.push({
    id: idCounter++,
    accion: 'rechazar',
    especialista: 'Dr. Ernesto López',
    fecha: new Date().toISOString(),
    observaciones: motivo,
  })
  notificar(`[EMAIL SIMULADO] Para: ${d.cliente.email}`)
  notificar(`[EMAIL SIMULADO] Asunto: Diagnóstico rechazado — ${d.proyecto}`)
  notificar(`[EMAIL SIMULADO] Mensaje: ${motivo}`)
  return { ...d }
}

function notificar(msg) {
  console.log(msg)
}
