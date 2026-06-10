import Dexie from 'dexie'

const db = new Dexie('DiagnosticosOffline')

db.version(1).stores({
  borradores: '++id, updatedAt',
  fotosPendientes: '++id, preguntaId, diagnosticoId',
})

export async function guardarBorradorOffline(datos) {
  await db.borradores.put({ ...datos, updatedAt: new Date().toISOString() })
}

export async function cargarBorradorOffline() {
  const registros = await db.borradores.toArray()
  if (registros.length === 0) return null
  return registros.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0]
}

export async function limpiarBorradorOffline() {
  await db.borradores.clear()
}

export async function guardarFotoPendiente(diagnosticoId, preguntaId, archivo) {
  const buffer = await archivo.arrayBuffer()
  await db.fotosPendientes.add({
    diagnosticoId,
    preguntaId,
    nombre: archivo.name,
    tipo: archivo.type,
    datos: buffer,
    createdAt: new Date().toISOString(),
  })
}

export async function obtenerFotosPendientes(diagnosticoId) {
  return db.fotosPendientes.where({ diagnosticoId }).toArray()
}

export async function eliminarFotosSincronizadas(diagnosticoId) {
  await db.fotosPendientes.where({ diagnosticoId }).delete()
}

export async function sincronizarPendientes(onEnvio) {
  const borradores = await db.borradores.toArray()
  const fotos = await db.fotosPendientes.toArray()

  if (borradores.length === 0 && fotos.length === 0) return { ok: true }

  console.log(`[Sync] Pendientes: ${borradores.length} borrador(es), ${fotos.length} foto(s)`)

  try {
    for (const b of borradores) {
      await onEnvio?.('borrador', b)
    }
    for (const f of fotos) {
      const blob = new Blob([f.datos], { type: f.tipo })
      await onEnvio?.('foto', { diagnosticoId: f.diagnosticoId, preguntaId: f.preguntaId, archivo: new File([blob], f.nombre, { type: f.tipo }) })
    }
    await db.borradores.clear()
    await db.fotosPendientes.clear()
    console.log('[Sync] Sincronización completada')
    return { ok: true }
  } catch (err) {
    console.error('[Sync] Error:', err)
    return { ok: false, error: err }
  }
}

export async function obtenerEstadoRed() {
  return navigator.onLine
}

export function escucharCambiosRed(onOnline, onOffline) {
  window.addEventListener('online', onOnline)
  window.addEventListener('offline', onOffline)
  return () => {
    window.removeEventListener('online', onOnline)
    window.removeEventListener('offline', onOffline)
  }
}
