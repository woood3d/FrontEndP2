import GalleryVirtualized from './GalleryVirtualized'

export default function GaleriaFotos({ fotos = [] }) {
  if (fotos.length === 0) {
    return <p className="text-xs italic text-gray-400">Sin fotos adjuntas</p>
  }

  return <GalleryVirtualized fotos={fotos} />
}
