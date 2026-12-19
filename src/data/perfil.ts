// Datos del portafolio. Todo lo que está entre [corchetes] o como "XX" es un
// marcador de posición: TODO reemplazar con información real de Victoria.

export const perfil = {
  nombre: 'Victoria',
  apellido: 'Valencia',
  rol: 'Especialista en logística y tarifas de flete internacional',
  corredores: ['Colombia', 'México', 'Estados Unidos'],
  modalidades: ['Marítimo', 'Terrestre', 'Aéreo'],
  palabras: ['Logística', 'Gestión', 'Buen servicio'],
  ubicacion: '[Ciudad, País]', // TODO
  disponible: true,
  lema: 'Cada carga merece una tarifa pensada para su ruta.',
  intro:
    'Cotizo fletes marítimos, terrestres y aéreos de contenedores y mercancía entre Colombia, México y Estados Unidos, a la medida de cada embarque y de cada cliente. Analizo la ruta, combino modalidades cuando conviene, explico cada número y acompaño la operación de principio a fin, para que nada quede al azar.',
  email: '[correo@dominio.com]', // TODO
  telefono: '[+00 000 000 0000]', // TODO
  linkedin: '', // TODO: URL de LinkedIn
  cv: '', // TODO: ruta a un PDF en /public, p. ej. '/cv-victoria-valencia.pdf'
};

// TODO: reemplazar con cifras reales y verificables.
export const resultados = [
  { cifra: 'XX', unidad: '+', etiqueta: 'Cotizaciones de flete elaboradas' },
  { cifra: 'XX', unidad: '%', etiqueta: 'Clientes que repiten' },
  { cifra: 'XX', unidad: 'h', etiqueta: 'Tiempo medio de respuesta a una cotización' },
  { cifra: 'XX', unidad: '+', etiqueta: 'Contenedores y embarques coordinados' },
];

// TODO: completar con la trayectoria real (más reciente primero).
export const experiencia = [
  {
    periodo: '[20XX — Actualidad]',
    cargo: '[Cargo]',
    empresa: '[Empresa]',
    descripcion:
      'Cotización de fletes internacionales Colombia · México · Estados Unidos, seguimiento con clientes y coordinación de embarques.',
  },
  {
    periodo: '[20XX — 20XX]',
    cargo: '[Cargo]',
    empresa: '[Empresa]',
    descripcion: '[Responsabilidades y logros principales en este puesto.]',
  },
  {
    periodo: '[20XX — 20XX]',
    cargo: '[Cargo]',
    empresa: '[Empresa]',
    descripcion: '[Responsabilidades y logros principales en este puesto.]',
  },
];

export const diferenciadores = [
  {
    titulo: 'Atención al detalle',
    texto:
      'Reviso cada variable del embarque —ruta, modalidad, tiempos de tránsito, recargos, requisitos aduaneros— antes de proponer una cifra. Lo que no se ve en una tarifa genérica es justo lo que yo cuido.',
  },
  {
    titulo: 'Comunicación clara',
    texto:
      'Explico cada componente de la tarifa en lenguaje sencillo y respondo a tiempo. Sabes siempre qué estás pagando y en qué punto está tu carga.',
  },
  {
    titulo: 'Trato personalizado',
    texto:
      'No hay dos cargas iguales ni dos clientes iguales. Escucho lo que necesitas y estoy abierta a ajustar la propuesta hasta que encaje.',
  },
];

export const piezaDestacada = {
  titulo: 'Una tarifa, hecha a medida',
  bajada:
    'Así se construye una cotización de flete internacional personalizada: con método, con dedicación y sin improvisar.',
  // TODO: reemplazar con un caso real (anonimizado si es necesario).
  ruta: { origen: '[Ciudad], CO', destino: '[Ciudad], US', modalidad: '[Marítimo FCL + terrestre]' },
  conceptos: [
    'Flete internacional',
    'Gastos en origen',
    'Gastos en destino',
    'Trámites aduaneros',
    'Seguro de la mercancía',
    'Recargos (combustible, temporada)',
  ],
  resultado: '[Resultado obtenido para el cliente: ahorro, tiempo, satisfacción…]',
};

export const metodo = [
  { paso: 'Escuchar', texto: 'Entiendo tu carga, la ruta, los plazos y lo que realmente importa para ti.' },
  { paso: 'Analizar', texto: 'Comparo opciones de ruta y modalidad y reviso cada costo, punto por punto.' },
  { paso: 'Proponer', texto: 'Presento una tarifa clara, desglosada y explicada.' },
  { paso: 'Acompañar', texto: 'Ajusto lo necesario y doy seguimiento hasta que la carga llega a destino.' },
];
