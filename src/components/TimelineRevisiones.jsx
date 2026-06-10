const etiquetas = {
  iniciar_revision: 'Revisión iniciada',
  validar: 'Validado',
  solicitar_info: 'Info. solicitada',
  cliente_reenvio: 'Cliente reenvió info',
  emitir_resultado: 'Resultado emitido',
  rechazar: 'Rechazado',
}

const colores = {
  iniciar_revision: 'border-blue-400',
  validar: 'border-green-400',
  solicitar_info: 'border-yellow-400',
  cliente_reenvio: 'border-purple-400',
  emitir_resultado: 'border-emerald-500',
  rechazar: 'border-red-400',
}

export default function TimelineRevisiones({ historial = [] }) {
  if (historial.length === 0) return null

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h3 className="mb-4 text-base font-semibold text-gray-800">Historial de revisiones</h3>
      <div className="space-y-0">
        {[...historial].reverse().map((h, i) => (
          <div key={h.id} className="relative flex gap-4 pb-6 last:pb-0">
            {/* Línea vertical */}
            {i < historial.length - 1 && (
              <div className="absolute left-[11px] top-5 h-full w-0.5 bg-gray-200" />
            )}
            {/* Círculo */}
            <div className={`relative z-10 mt-1 size-6 shrink-0 rounded-full border-2 ${colores[h.accion] || 'border-gray-300'} bg-white`} />
            {/* Contenido */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-sm font-semibold text-gray-800">{etiquetas[h.accion] || h.accion}</span>
                <span className="text-xs text-gray-400">{new Date(h.fecha).toLocaleString('es-MX')}</span>
              </div>
              <p className="text-xs text-gray-500">{h.especialista}</p>
              {h.observaciones && (
                <p className="mt-1 text-sm text-gray-600">{h.observaciones}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
