import { useState, useRef, useCallback } from 'react'
import { comprimirImagen, formatFileSize } from '../services/imageCompression'

const MAX_RETRIES = 3

export default function ImageUploader({ onFotoChange, fotos = [] }) {
  const inputRef = useRef(null)
  const [items, setItems] = useState(fotos.map((f) => ({ ...f, estado: 'completado', progreso: 100 })))
  const [comprimiendo, setComprimiendo] = useState(false)

  const actualizarItem = useCallback((id, patch) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)))
  }, [])

  const handleSelect = async (e) => {
    const files = Array.from(e.target.files)
    if (files.length === 0) return

    setComprimiendo(true)
    for (const file of files) {
      const id = crypto.randomUUID()
      const itemTemp = {
        id, archivo: file, url: URL.createObjectURL(file),
        nombre: file.name, tamanio: file.size, estado: 'comprimiendo', progreso: 0,
      }
      setItems((prev) => [...prev, itemTemp])

      try {
        const comprimido = await comprimirImagen(file, (p) => actualizarItem(id, { progreso: p }))
        actualizarItem(id, {
          archivo: comprimido, url: URL.createObjectURL(comprimido),
          tamanio: comprimido.size, estado: 'completado', progreso: 100,
        })
      } catch {
        actualizarItem(id, { estado: 'error', progreso: 0 })
      }
    }
    setComprimiendo(false)
    onFotoChange(items.filter((it) => it.estado !== 'eliminado'))
    e.target.value = ''
  }

  const reintentar = async (id) => {
    const item = items.find((it) => it.id === id)
    if (!item?.archivo) return
    const reintentos = item.reintentos || 0
    if (reintentos >= MAX_RETRIES) { actualizarItem(id, { estado: 'error', reintentos: MAX_RETRIES }); return }
    actualizarItem(id, { estado: 'comprimiendo', progreso: 0, reintentos: reintentos + 1 })
    try {
      const comprimido = await comprimirImagen(item.archivo, (p) => actualizarItem(id, { progreso: p }))
      actualizarItem(id, { archivo: comprimido, url: URL.createObjectURL(comprimido), tamanio: comprimido.size, estado: 'completado', progreso: 100 })
    } catch {
      actualizarItem(id, { estado: 'error', reintentos: item.reintentos || 0 })
    }
  }

  const cancelar = (id) => {
    const item = items.find((it) => it.id === id)
    if (item?.url) URL.revokeObjectURL(item.url)
    actualizarItem(id, { estado: 'cancelado' })
  }

  const eliminar = (id) => {
    const item = items.find((it) => it.id === id)
    if (item?.url) URL.revokeObjectURL(item.url)
    actualizarItem(id, { estado: 'eliminado' })
    onFotoChange(items.filter((it) => it.id !== id && it.estado !== 'eliminado'))
  }

  const visibles = items.filter((it) => it.estado !== 'eliminado')

  return (
    <div className="space-y-2">
      <button type="button" onClick={() => inputRef.current?.click()} disabled={comprimiendo}
        className="rounded-lg border border-dashed border-gray-400 px-4 py-2 text-sm text-gray-600 hover:border-blue-500 hover:text-blue-600 disabled:opacity-50"
      >
        {comprimiendo ? 'Comprimiendo...' : '+ Agregar foto'}
      </button>
      <input ref={inputRef} type="file" accept="image/*" multiple onChange={handleSelect} className="hidden" />

      {visibles.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {visibles.map((p) => (
            <div key={p.id} className={`relative w-20 rounded-lg border p-1 ${
              p.estado === 'error' ? 'border-red-300 bg-red-50' :
              p.estado === 'cancelado' ? 'border-gray-300 bg-gray-100 opacity-60' : 'bg-white'
            }`}>
              <div className="relative mb-1 aspect-square overflow-hidden rounded">
                {(p.estado === 'comprimiendo' || p.estado === 'completado') && p.url && (
                  <img src={p.url} alt={p.nombre} className="size-full object-cover" />
                )}
                {p.estado === 'comprimiendo' && (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <span className="text-xs font-bold text-white">{p.progreso}%</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200">
                      <div className="h-full bg-blue-500 transition-all" style={{ width: p.progreso + '%' }} />
                    </div>
                  </>
                )}
                {p.estado === 'error' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-red-100">
                    <span className="text-xs text-red-500">Error</span>
                  </div>
                )}
                {p.estado === 'cancelado' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                    <span className="text-xs text-gray-400">Cancelado</span>
                  </div>
                )}
              </div>
              <p className="truncate text-[10px] text-gray-500" title={p.nombre}>{p.nombre}</p>
              {p.tamanio && <p className="text-[9px] text-gray-400">{formatFileSize(p.tamanio)}</p>}
              <div className="mt-1 flex justify-center gap-0.5">
                {p.estado === 'comprimiendo' && (
                  <button type="button" onClick={() => cancelar(p.id)}
                    className="rounded bg-gray-200 px-1.5 py-0.5 text-[10px] text-gray-600 hover:bg-gray-300">
                    Cancelar
                  </button>
                )}
                {p.estado === 'error' && (
                  <button type="button" onClick={() => reintentar(p.id)}
                    className="rounded bg-orange-200 px-1.5 py-0.5 text-[10px] text-orange-700 hover:bg-orange-300">
                    Reintentar
                  </button>
                )}
                {(p.estado === 'completado' || p.estado === 'cancelado' || p.estado === 'error') && (
                  <button type="button" onClick={() => eliminar(p.id)}
                    className="rounded bg-gray-200 px-1.5 py-0.5 text-[10px] text-gray-600 hover:bg-gray-300">
                    Eliminar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
