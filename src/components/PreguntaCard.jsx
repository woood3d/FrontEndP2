import ImageUploader from './ImageUploader'

export default function PreguntaCard({ pregunta, valor, onRespuesta, fotos, onFotos }) {
  return (
    <div className="rounded-lg border bg-gray-50 p-4">
      <p className="mb-3 text-sm font-medium text-gray-800">{pregunta.texto}</p>

      <div className="flex gap-3" role="radiogroup" aria-label={`Opciones para: ${pregunta.texto}`}>
        {['Sí', 'No', 'No aplica'].map((op) => (
          <label
            key={op}
            className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition focus-within:ring-2 focus-within:ring-blue-500 ${
              valor === op
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400'
            }`}
          >
            <input
              type="radio"
              name={pregunta.id}
              value={op}
              checked={valor === op}
              onChange={() => onRespuesta(pregunta.id, op)}
              className="sr-only"
            />
            {op}
          </label>
        ))}
      </div>

      <div className="mt-3">
        <ImageUploader
          fotos={fotos?.[pregunta.id] || []}
          onFotoChange={(imgs) => onFotos(pregunta.id, imgs)}
        />
      </div>
    </div>
  )
}
