import imageCompression from 'browser-image-compression'

const MAX_SIZE_MB = 1

export async function comprimirImagen(file, onProgress) {
  const opciones = {
    maxSizeMB: MAX_SIZE_MB,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    onProgress: (p) => onProgress?.(Math.round(p)),
  }

  try {
    const comprimido = await imageCompression(file, opciones)
    return comprimido
  } catch (err) {
    console.warn('[Compresión] Falló, usando original:', err.message)
    return file
  }
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1048576).toFixed(1)} MB`
}
