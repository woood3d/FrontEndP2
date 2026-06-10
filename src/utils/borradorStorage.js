export const STORAGE_KEY = 'diagnostico_borrador'

export function guardarBorrador(datos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(datos))
}

export function cargarBorrador() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : null
}

export function limpiarBorrador() {
  localStorage.removeItem(STORAGE_KEY)
}
