import { useState, useEffect, useRef, useCallback } from 'react'
import { Grid } from 'react-window'
import OptimizedImage from './OptimizedImage'

const THUMB_SIZE = 80
const GAP = 8
const COLUMNS = 4

export default function GalleryVirtualized({ fotos = [] }) {
  const [modalIndex, setModalIndex] = useState(null)
  const [touchStart, setTouchStart] = useState(null)

  useEffect(() => {
    if (modalIndex === null) return
    const handler = (e) => {
      if (e.key === 'Escape') { setModalIndex(null); return }
      if (e.key === 'ArrowRight') setModalIndex((prev) => Math.min(prev + 1, fotos.length - 1))
      if (e.key === 'ArrowLeft') setModalIndex((prev) => Math.max(prev - 1, 0))
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [modalIndex, fotos.length])

  const handleTouchStartCapture = useCallback((e) => {
    setTouchStart(e.touches[0].clientX)
  }, [])

  const handleTouchEndCapture = useCallback((e) => {
    if (touchStart === null) return
    const diff = e.changedTouches[0].clientX - touchStart
    if (Math.abs(diff) > 60) {
      if (diff < 0) setModalIndex((prev) => Math.min(prev + 1, fotos.length - 1))
      else setModalIndex((prev) => Math.max(prev - 1, 0))
    }
    setTouchStart(null)
  }, [touchStart, fotos.length])

  useEffect(() => {
    if (modalIndex === null) return
    ;[-1, 0, 1].forEach((offset) => {
      const idx = modalIndex + offset
      if (idx >= 0 && idx < fotos.length) {
        const link = document.createElement('link')
        link.rel = 'prefetch'
        link.as = 'image'
        link.href = fotos[idx].url
        document.head.appendChild(link)
        setTimeout(() => link.remove(), 1000)
      }
    })
  }, [modalIndex, fotos])

  if (fotos.length === 0) {
    return <p className="text-xs italic text-gray-400">Sin fotos adjuntas</p>
  }

  const cols = Math.min(COLUMNS, fotos.length)
  const rows = Math.ceil(fotos.length / cols)

  const Cell = ({ columnIndex, rowIndex, style }) => {
    const idx = rowIndex * cols + columnIndex
    if (idx >= fotos.length) return null
    const f = fotos[idx]
    return (
      <button
        type="button"
        onClick={() => setModalIndex(idx)}
        style={style}
        className="p-0 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
        aria-label={`Foto ${idx + 1}: ${f.nombre}`}
      >
        <OptimizedImage
          src={f.url}
          alt={f.nombre}
          className="size-full rounded-lg border object-cover"
        />
      </button>
    )
  }

  return (
    <>
      <Grid
        columnCount={cols}
        columnWidth={THUMB_SIZE + GAP}
        height={Math.min(rows, 4) * (THUMB_SIZE + GAP)}
        rowCount={rows}
        rowHeight={THUMB_SIZE + GAP}
        width={cols * (THUMB_SIZE + GAP)}
      >
        {Cell}
      </Grid>

      {modalIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setModalIndex(null)}
          onTouchStart={handleTouchStartCapture}
          onTouchEnd={handleTouchEndCapture}
          role="dialog"
          aria-label="Vista ampliada de foto"
          aria-modal="true"
        >
          <div
            className="relative max-w-4xl rounded-xl bg-white p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalIndex(null)}
              className="absolute -top-3 -right-3 z-10 flex size-8 items-center justify-center rounded-full bg-gray-800 text-white shadow hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Cerrar"
            >
              ✕
            </button>
            {modalIndex > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); setModalIndex((prev) => prev - 1) }}
                className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-white hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Foto anterior"
              >
                ‹
              </button>
            )}
            {modalIndex < fotos.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); setModalIndex((prev) => prev + 1) }}
                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-white hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Foto siguiente"
              >
                ›
              </button>
            )}
            <OptimizedImage
              src={fotos[modalIndex].url}
              alt={fotos[modalIndex].nombre}
              className="max-h-[80vh] w-full rounded-lg object-contain"
            />
            <p className="mt-2 text-center text-sm text-gray-500">
              {fotos[modalIndex].nombre} ({modalIndex + 1} / {fotos.length})
            </p>
          </div>
        </div>
      )}
    </>
  )
}
