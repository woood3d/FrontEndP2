import { trackEvent } from './analytics'

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

/* ─── Mock data ─── */

const usuariosMock = [
  { id: 1, nombre: 'Santiago Acosta Sotelo', email: 'santiagoacostastl@gmail.com', rol: 'cliente', tipoLicencia: 'premium', fechaVencimiento: '2027-01-15', activo: true },
  { id: 2, nombre: 'María García López', email: 'maria@example.com', rol: 'cliente', tipoLicencia: 'basica', fechaVencimiento: '2026-08-20', activo: true },
  { id: 3, nombre: 'Carlos López Martínez', email: 'carlos@example.com', rol: 'cliente', tipoLicencia: 'basica', fechaVencimiento: '2025-12-01', activo: false },
  { id: 4, nombre: 'Ana Torres Ruiz', email: 'ana@example.com', rol: 'cliente', tipoLicencia: 'premium', fechaVencimiento: '2027-05-10', activo: true },
  { id: 5, nombre: 'Roberto Hernández', email: 'roberto@example.com', rol: 'cliente', tipoLicencia: 'gratuita', fechaVencimiento: '2026-06-15', activo: true },
  { id: 6, nombre: 'Dr. Ernesto López', email: 'especialista@test.com', rol: 'especialista', tipoLicencia: 'profesional', fechaVencimiento: '2027-03-01', activo: true },
  { id: 7, nombre: 'Lic. Laura Mendoza', email: 'laura@example.com', rol: 'especialista', tipoLicencia: 'profesional', fechaVencimiento: '2026-11-20', activo: true },
  { id: 8, nombre: 'Admin Sistema', email: 'admin@test.com', rol: 'admin', tipoLicencia: null, fechaVencimiento: null, activo: true },
]

const diagnosticosCompletadosMock = [
  { mes: 'Ene', cantidad: 4 },
  { mes: 'Feb', cantidad: 7 },
  { mes: 'Mar', cantidad: 5 },
  { mes: 'Abr', cantidad: 9 },
  { mes: 'May', cantidad: 12 },
  { mes: 'Jun', cantidad: 8 },
]

const distribucionInmuebleMock = [
  { tipo: 'Casa habitación', cantidad: 18 },
  { tipo: 'Edificio de oficinas', cantidad: 12 },
  { tipo: 'Local comercial', cantidad: 9 },
  { tipo: 'Restaurante', cantidad: 7 },
  { tipo: 'Escuela', cantidad: 5 },
  { tipo: 'Otro', cantidad: 4 },
]

const categoriasBajoCumplimientoMock = [
  { categoria: 'Sanitarios', cumplimiento: 34 },
  { categoria: 'Señalización', cumplimiento: 41 },
  { categoria: 'Estacionamiento', cumplimiento: 52 },
]

const especialistasRevisionesMock = [
  { nombre: 'Dr. Ernesto López', revisiones: 24 },
  { nombre: 'Lic. Laura Mendoza', revisiones: 18 },
  { nombre: 'Dr. Javier Ruiz', revisiones: 12 },
  { nombre: 'Arq. Patricia Soto', revisiones: 7 },
]

const licenciasMock = [
  { id: 1, usuario: 'Santiago Acosta Sotelo', email: 'santiagoacostastl@gmail.com', tipo: 'premium', inicio: '2026-01-15', vencimiento: '2027-01-15', activa: true },
  { id: 2, usuario: 'María García López', email: 'maria@example.com', tipo: 'basica', inicio: '2025-08-20', vencimiento: '2026-08-20', activa: true },
  { id: 3, usuario: 'Carlos López Martínez', email: 'carlos@example.com', tipo: 'basica', inicio: '2024-12-01', vencimiento: '2025-12-01', activa: false },
  { id: 4, usuario: 'Ana Torres Ruiz', email: 'ana@example.com', tipo: 'premium', inicio: '2026-05-10', vencimiento: '2027-05-10', activa: true },
  { id: 5, usuario: 'Roberto Hernández', email: 'roberto@example.com', tipo: 'gratuita', inicio: '2025-06-15', vencimiento: '2026-06-15', activa: true },
  { id: 6, usuario: 'Dr. Ernesto López', email: 'especialista@test.com', tipo: 'profesional', inicio: '2026-03-01', vencimiento: '2027-03-01', activa: true },
  { id: 7, usuario: 'Lic. Laura Mendoza', email: 'laura@example.com', tipo: 'profesional', inicio: '2025-11-20', vencimiento: '2026-11-20', activa: true },
]

let licenciaIdCounter = licenciasMock.length + 1

/* ─── API ─── */

export async function obtenerKPIs() {
  await delay()
  const totalUsuarios = usuariosMock.length
  const licenciasActivas = licenciasMock.filter((l) => l.activa).length
  const licenciasVencidas = licenciasMock.filter((l) => !l.activa).length
  const completadosEsteMes = 8
  const promedioCumplimiento = 47
  return { totalUsuarios, licenciasActivas, licenciasVencidas, completadosEsteMes, promedioCumplimiento }
}

export async function obtenerEvolucionMensual() {
  await delay()
  return [...diagnosticosCompletadosMock]
}

export async function obtenerDistribucionInmueble() {
  await delay()
  return [...distribucionInmuebleMock]
}

export async function obtenerCategoriasBajoCumplimiento() {
  await delay()
  return [...categoriasBajoCumplimientoMock]
}

export async function obtenerEspecialistasRevisiones() {
  await delay()
  return [...especialistasRevisionesMock]
}

export async function obtenerUsuarios() {
  await delay()
  return [...usuariosMock]
}

export async function actualizarRolUsuario(id, nuevoRol) {
  await delay()
  const u = usuariosMock.find((u) => u.id === id)
  if (!u) throw new Error('Usuario no encontrado')
  u.rol = nuevoRol
  console.log(`[ADMIN] Rol de ${u.nombre} actualizado a ${nuevoRol}`)
  return { ...u }
}

export async function toggleEstadoUsuario(id) {
  await delay()
  const u = usuariosMock.find((u) => u.id === id)
  if (!u) throw new Error('Usuario no encontrado')
  u.activo = !u.activo
  console.log(`[ADMIN] Usuario ${u.nombre} ${u.activo ? 'activado' : 'suspendido'}`)
  return { ...u }
}

export async function resetearPassword(id) {
  await delay()
  const u = usuariosMock.find((u) => u.id === id)
  if (!u) throw new Error('Usuario no encontrado')
  console.log(`[ADMIN] Contraseña de ${u.nombre} restablecida a "temp123"`)
  return { ...u }
}

export async function obtenerLicencias() {
  await delay()
  return [...licenciasMock]
}

export async function generarLicencia({ usuario, email, tipo, inicio, vencimiento }) {
  await delay()
  const nueva = { id: licenciaIdCounter++, usuario, email, tipo, inicio, vencimiento, activa: true }
  licenciasMock.push(nueva)
  console.log(`[ADMIN] Licencia generada para ${usuario} (${tipo})`)
  return { ...nueva }
}

export async function exportarTodo() {
  await delay(1000)
  const data = {
    usuarios: usuariosMock,
    diagnosticos: diagnosticosCompletadosMock,
    licencias: licenciasMock,
  }
  console.log('[EXPORT] Datos exportados:', data)
  trackEvent('ExportarDatos', { formato: 'json' })
  /* Simular descarga */
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `exportacion-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
  return { ok: true }
}

export async function enviarNotificacionGlobal({ mensaje, tipo }) {
  await delay()
  console.log(`[NOTIFICACIÓN GLOBAL] Tipo: ${tipo}`)
  console.log(`[NOTIFICACIÓN GLOBAL] Mensaje: ${mensaje}`)
  console.log(`[NOTIFICACIÓN GLOBAL] Enviado a ${usuariosMock.length} usuarios`)
  return { ok: true }
}
