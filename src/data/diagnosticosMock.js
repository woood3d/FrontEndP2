function placeholderImg(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="#e5e7eb"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-size="14" font-family="sans-serif">${label}</text>
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const ahora = new Date()

function fecha(diasAtras) {
  const d = new Date(ahora)
  d.setDate(d.getDate() - diasAtras)
  return d.toISOString()
}

export const diagnosticosMock = [
  {
    id: 1,
    proyecto: 'Casa habitación Av. Reforma',
    cliente: { nombre: 'Santiago Acosta Sotelo', email: 'santiagoacostastl@gmail.com' },
    fechaEnvio: '2026-05-25',
    estado: 'en_revision',
    datosGenerales: {
      nombre: 'Casa habitación Av. Reforma',
      direccion: 'Av. Reforma #123, Col. Centro',
      tipo: 'Casa habitación',
      fecha: '2026-05-20',
    },
    respuestas: {
      'est-01': { valor: 'Sí', fotos: [{ id: 'f1', url: placeholderImg('Foto 1'), nombre: 'estacionamiento-1.jpg' }] },
      'est-02': { valor: 'No', fotos: [{ id: 'f2', url: placeholderImg('Foto 2'), nombre: 'estacionamiento-2.jpg' }] },
      'est-03': { valor: 'Sí', fotos: [] },
      'acc-01': { valor: 'Sí', fotos: [{ id: 'f3', url: placeholderImg('Foto 3'), nombre: 'acceso-1.jpg' }] },
      'acc-02': { valor: 'No', fotos: [] },
      'cir-01': { valor: 'No', fotos: [{ id: 'f4', url: placeholderImg('Foto 4'), nombre: 'circulacion-1.jpg' }, { id: 'f5', url: placeholderImg('Foto 5'), nombre: 'circulacion-2.jpg' }] },
      'cir-02': { valor: 'No aplica', fotos: [] },
      'san-01': { valor: 'Sí', fotos: [] },
      'san-02': { valor: 'Sí', fotos: [{ id: 'f6', url: placeholderImg('Foto 6'), nombre: 'sanitario-1.jpg' }] },
      'sen-01': { valor: 'No', fotos: [] },
      'sen-02': { valor: 'No', fotos: [] },
      'eva-01': { valor: 'Sí', fotos: [{ id: 'f7', url: placeholderImg('Foto 7'), nombre: 'evacuacion-1.jpg' }] },
      'eva-02': { valor: 'No', fotos: [] },
    },
    observaciones: {},
    historialRevision: [
      { id: 1, accion: 'iniciar_revision', especialista: 'Dr. Ernesto López', fecha: fecha(1), observaciones: 'Se inicia revisión del diagnóstico.' },
      { id: 2, accion: 'solicitar_info', especialista: 'Dr. Ernesto López', fecha: fecha(0.5), observaciones: 'Favor de proporcionar una fotografía con las medidas del cajón de estacionamiento.' },
      /* Simula que el cliente ya reenvió la info */
      { id: 3, accion: 'cliente_reenvio', especialista: 'Santiago Acosta Sotelo', fecha: fecha(0.2), observaciones: 'El cliente reenvió la información solicitada.' },
    ],
  },
  {
    id: 2,
    proyecto: 'Oficina corporativa Polanco',
    cliente: { nombre: 'María García López', email: 'maria@example.com' },
    fechaEnvio: '2026-05-22',
    estado: 'informacion_adicional_requerida',
    datosGenerales: {
      nombre: 'Oficina corporativa Polanco',
      direccion: 'Av. Ejército Nacional #456, Polanco',
      tipo: 'Edificio de oficinas',
      fecha: '2026-05-18',
    },
    respuestas: {
      'est-01': { valor: 'Sí', fotos: [] },
      'est-02': { valor: 'No', fotos: [{ id: 'f8', url: placeholderImg('Foto 8'), nombre: 'est-2.jpg' }] },
      'est-03': { valor: 'Sí', fotos: [] },
      'acc-01': { valor: 'Sí', fotos: [] },
      'acc-02': { valor: 'Sí', fotos: [] },
      'cir-01': { valor: 'Sí', fotos: [] },
      'cir-02': { valor: 'Sí', fotos: [] },
      'san-01': { valor: 'No', fotos: [{ id: 'f9', url: placeholderImg('Foto 9'), nombre: 'san.jpg' }] },
      'san-02': { valor: 'No', fotos: [] },
      'sen-01': { valor: 'Sí', fotos: [] },
      'sen-02': { valor: 'No', fotos: [] },
      'eva-01': { valor: 'Sí', fotos: [] },
      'eva-02': { valor: 'Sí', fotos: [] },
    },
    observaciones: { 'est-02': 'Favor de proporcionar una foto con las medidas exactas del cajón.' },
    historialRevision: [
      { id: 1, accion: 'iniciar_revision', especialista: 'Dr. Ernesto López', fecha: fecha(3), observaciones: 'Se inicia revisión.' },
      { id: 2, accion: 'solicitar_info', especialista: 'Dr. Ernesto López', fecha: fecha(2), observaciones: 'Hace falta una foto del área de sanitarios con las barras de apoyo visibles.' },
    ],
  },
  {
    id: 3,
    proyecto: 'Local comercial Condesa',
    cliente: { nombre: 'Carlos López Martínez', email: 'carlos@example.com' },
    fechaEnvio: '2026-05-18',
    estado: 'resultado_final_emitido',
    datosGenerales: {
      nombre: 'Local comercial Condesa',
      direccion: 'Ámsterdam #789, Condesa',
      tipo: 'Local comercial',
      fecha: '2026-05-15',
    },
    respuestas: {
      'est-01': { valor: 'No aplica', fotos: [] },
      'est-02': { valor: 'No aplica', fotos: [] },
      'est-03': { valor: 'Sí', fotos: [] },
      'acc-01': { valor: 'Sí', fotos: [] },
      'acc-02': { valor: 'Sí', fotos: [] },
      'cir-01': { valor: 'No', fotos: [] },
      'cir-02': { valor: 'No aplica', fotos: [] },
      'san-01': { valor: 'Sí', fotos: [] },
      'san-02': { valor: 'Sí', fotos: [] },
      'sen-01': { valor: 'Sí', fotos: [] },
      'sen-02': { valor: 'No', fotos: [] },
      'eva-01': { valor: 'Sí', fotos: [] },
      'eva-02': { valor: 'Sí', fotos: [] },
    },
    observaciones: { 'eva-01': 'Ruta de evacuación en excelente estado.' },
    historialRevision: [
      { id: 1, accion: 'iniciar_revision', especialista: 'Dr. Ernesto López', fecha: fecha(10), observaciones: 'Revisión iniciada.' },
      { id: 2, accion: 'validar', especialista: 'Dr. Ernesto López', fecha: fecha(8), observaciones: 'Respuestas y fotos validadas correctamente.' },
      { id: 3, accion: 'emitir_resultado', especialista: 'Dr. Ernesto López', fecha: fecha(7), observaciones: 'Resultado final emitido.' },
    ],
    resultadoFinal: {
      porcentaje: 72,
      recomendaciones: 'Se recomienda instalar señalización táctil en puntos clave y ensanchar los pasillos interiores a 120 cm para cumplir con la normativa vigente.',
      fecha: fecha(7),
    },
  },
  {
    id: 4,
    proyecto: 'Restaurante Insurgentes',
    cliente: { nombre: 'Ana Torres Ruiz', email: 'ana@example.com' },
    fechaEnvio: '2026-05-28',
    estado: 'en_revision',
    datosGenerales: {
      nombre: 'Restaurante Insurgentes',
      direccion: 'Insurgentes Sur #1000, Del Valle',
      tipo: 'Restaurante',
      fecha: '2026-05-25',
    },
    respuestas: {
      'est-01': { valor: 'No', fotos: [{ id: 'f10', url: placeholderImg('Foto 10'), nombre: 'rest-est.jpg' }] },
      'est-02': { valor: 'No', fotos: [] },
      'est-03': { valor: 'Sí', fotos: [] },
      'acc-01': { valor: 'No', fotos: [{ id: 'f11', url: placeholderImg('Foto 11'), nombre: 'rest-acc.jpg' }] },
      'acc-02': { valor: 'Sí', fotos: [] },
      'cir-01': { valor: 'Sí', fotos: [] },
      'cir-02': { valor: 'No', fotos: [] },
      'san-01': { valor: 'No', fotos: [{ id: 'f12', url: placeholderImg('Foto 12'), nombre: 'rest-san.jpg' }] },
      'san-02': { valor: 'No', fotos: [] },
      'sen-01': { valor: 'Sí', fotos: [] },
      'sen-02': { valor: 'No', fotos: [] },
      'eva-01': { valor: 'Sí', fotos: [] },
      'eva-02': { valor: 'Sí', fotos: [] },
    },
    observaciones: {},
    historialRevision: [
      { id: 1, accion: 'iniciar_revision', especialista: 'Dr. Ernesto López', fecha: fecha(0.5), observaciones: 'Se inicia revisión del diagnóstico.' },
    ],
  },
  {
    id: 5,
    proyecto: 'Escuela Primaria Benito Juárez',
    cliente: { nombre: 'Roberto Hernández', email: 'roberto@example.com' },
    fechaEnvio: '2026-05-30',
    estado: 'rechazado',
    datosGenerales: {
      nombre: 'Escuela Primaria Benito Juárez',
      direccion: 'Calle 5 de Mayo #50, Centro',
      tipo: 'Escuela',
      fecha: '2026-05-28',
    },
    respuestas: {
      'est-01': { valor: 'No', fotos: [] },
      'est-02': { valor: 'No', fotos: [] },
      'est-03': { valor: 'Sí', fotos: [] },
      'acc-01': { valor: 'Sí', fotos: [] },
      'acc-02': { valor: 'No', fotos: [] },
      'cir-01': { valor: 'No', fotos: [] },
      'cir-02': { valor: 'No', fotos: [] },
      'san-01': { valor: 'No', fotos: [] },
      'san-02': { valor: 'No', fotos: [] },
      'sen-01': { valor: 'No', fotos: [] },
      'sen-02': { valor: 'No', fotos: [] },
      'eva-01': { valor: 'No', fotos: [] },
      'eva-02': { valor: 'No', fotos: [] },
    },
    observaciones: {},
    historialRevision: [
      { id: 1, accion: 'iniciar_revision', especialista: 'Dr. Ernesto López', fecha: fecha(5), observaciones: 'Revisión iniciada.' },
      { id: 2, accion: 'rechazar', especialista: 'Dr. Ernesto López', fecha: fecha(4), observaciones: 'El inmueble no cumple con los requisitos mínimos de accesibilidad. Se requiere una remodelación completa.' },
    ],
    motivoRechazo: 'El inmueble no cumple con los requisitos mínimos de accesibilidad. Se requiere una remodelación completa antes de volver a solicitar el diagnóstico.',
  },
]
