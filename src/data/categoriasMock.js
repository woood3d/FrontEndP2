export const categorias = [
  {
    id: 'estacionamiento',
    nombre: 'Estacionamiento',
    descripcion: 'Accesibilidad en cajones de estacionamiento y rutas de acceso',
    preguntas: [
      {
        id: 'est-01',
        texto: '¿Existen cajones de estacionamiento reservados para personas con discapacidad?',
      },
      {
        id: 'est-02',
        texto: '¿Los cajones reservados tienen las dimensiones mínimas reglamentarias (3.80 m de ancho)?',
      },
      {
        id: 'est-03',
        texto: '¿La ruta del estacionamiento al acceso principal es accesible (sin desniveles)?',
      },
    ],
  },
  {
    id: 'accesos',
    nombre: 'Accesos',
    descripcion: 'Puertas, rampas y entradas principales',
    preguntas: [
      {
        id: 'acc-01',
        texto: '¿El acceso principal cuenta con rampa o está a nivel de banqueta?',
      },
      {
        id: 'acc-02',
        texto: '¿La puerta de acceso tiene un ancho libre mínimo de 90 cm?',
      },
    ],
  },
  {
    id: 'circulaciones',
    nombre: 'Circulaciones',
    descripcion: 'Pasillos, elevadores y corredores interiores',
    preguntas: [
      {
        id: 'cir-01',
        texto: '¿Los pasillos tienen un ancho mínimo de 120 cm?',
      },
      {
        id: 'cir-02',
        texto: '¿Existe elevador o plataforma en edificios de más de una planta?',
      },
    ],
  },
  {
    id: 'sanitarios',
    nombre: 'Sanitarios',
    descripcion: 'Baños accesibles y módulos sanitarios',
    preguntas: [
      {
        id: 'san-01',
        texto: '¿Existe al menos un sanitario accesible por nivel?',
      },
      {
        id: 'san-02',
        texto: '¿El sanitario accesible cuenta con barras de apoyo y espacio de transferencia?',
      },
    ],
  },
  {
    id: 'senalizacion',
    nombre: 'Señalización',
    descripcion: 'Señales táctiles, visuales y auditivas',
    preguntas: [
      {
        id: 'sen-01',
        texto: '¿Existe señalética con pictogramas y contraste de colores?',
      },
      {
        id: 'sen-02',
        texto: '¿Hay señales táctiles o braille en puntos clave?',
      },
    ],
  },
  {
    id: 'evacuacion',
    nombre: 'Evacuación',
    descripcion: 'Rutas de salida, alarmas y zonas seguras',
    preguntas: [
      {
        id: 'eva-01',
        texto: '¿Las rutas de evacuación están señalizadas y libres de obstáculos?',
      },
      {
        id: 'eva-02',
        texto: '¿Existe un sistema de alarma visual y auditiva para emergencias?',
      },
    ],
  },
]

export const tiposInmueble = [
  'Casa habitación',
  'Edificio de oficinas',
  'Local comercial',
  'Bodega / Industrial',
  'Escuela',
  'Hospital / Clínica',
  'Hotel',
  'Restaurante',
  'Otro',
]
