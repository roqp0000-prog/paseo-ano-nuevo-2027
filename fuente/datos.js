/* Contenido del paseo. Para cambiar un texto, un lugar o la lista, se edita solo este archivo. */
const maps = (lat, lon, id) =>
  `https://www.google.com/maps/search/?api=1&query=${lat}%2C${lon}&query_place_id=${id}`;

const LUGARES = {
  barbara: { nombre: 'Santa Bárbara', lat: -37.6668, lon: -72.0219, km: 62,
    texto: 'Compramos las verduras, los huevos y el pan antes de subir.',
    url: 'https://www.google.com/maps/search/?api=1&query=Santa+B%C3%A1rbara%2C+Biob%C3%ADo%2C+Chile' },
  trawun: { nombre: 'Mirador Trawün', lat: -37.8285775, lon: -71.6765136, km: 21,
    texto: 'Aquí se juntan el Queuco y el Biobío. Suele haber sopaipillas y mote con huesillo.',
    url: maps(-37.8285775, -71.6765136, 'ChIJv4MiAS1ibJYR7XlDV9IbGOE') },
  rayen: { nombre: 'Cabañas Rayen', lat: -37.81146, lon: -71.5500575, km: 0,
    texto: 'Nuestra base, a la orilla del Queuco, en Pitril. Está a 13 km de Ralco.',
    url: maps(-37.81146, -71.5500575, 'ChIJt57f8slfbJYR6X275qqPYyk') },
  azul: { nombre: 'Salto Azul', lat: -37.763223, lon: -71.529685, km: 6,
    texto: 'Cascada turquesa con puente colgante. Son unos 15 a 20 minutos a pie.',
    url: maps(-37.763223, -71.529685, 'ChIJs77-RwBfbJYRAE3q5yN2lKQ') },
  museo: { nombre: 'Museo Pewenche', lat: -37.8824857, lon: -71.6368702, km: 13, corre: -4,
    texto: 'Museo chico, en Ralco. Se recorre en 20 minutos y cuesta cerca de $1.000.',
    url: maps(-37.8824857, -71.6368702, 'ChIJNf1wF0KKbJYRFuFF8lUd2gY') },
  nicolas: { nombre: 'Mirador Nicolás S.', lat: -37.8816348, lon: -71.6209137, km: 15, corre: 4,
    texto: 'Linda vista, poco antes de Ralco. Se entra por un camino lateral de 1,6 km.',
    url: maps(-37.8816348, -71.6209137, 'ChIJYdniSACLbJYRa6k6I9N2-c8') },
  newenko: { nombre: 'Saltos de Newenko', lat: -37.7800806, lon: -71.7331966, km: 34,
    texto: 'Cascada con poza para bañarse, a 5 minutos a pie. En enero de 2026 costaba $5.000 por adulto.',
    url: maps(-37.7800806, -71.7331966, 'ChIJQWVSFQZlbJYRYs9_Day0DG0') },
  playa: { nombre: 'Playa Ralco', lat: -37.741853, lon: -71.7927967, km: 41,
    texto: 'Playa de lago, gratis y con baños. Los sábados abre de 11:00 a 21:00.',
    url: maps(-37.741853, -71.7927967, 'ChIJrbGxTZN6bJYR0hR2OPAzAew') },
  rincon: { nombre: 'Rincón del Lago', lat: -37.7364984, lon: -71.7931969, km: 41, sinPin: 1,
    texto: 'Restaurante con vista al lago, a un paso de Playa Ralco. Los sábados abre de 10:00 a 18:00.',
    url: maps(-37.7364984, -71.7931969, 'ChIJeXt2XZF6bJYRiAwIDn8d8kc') },
  huequecura: { nombre: 'Mirador Huequecura', lat: -37.7106622, lon: -71.8155104, km: 46,
    texto: 'Gratis, con baños, helados y artesanía. Un sendero corto llega a la vista del embalse Angostura.',
    url: maps(-37.7106622, -71.8155104, 'ChIJOVphS4lwbJYREBKY-sg_7xQ') }
};

const DIAS = [
  { id: 'jueves', corto: 'Jue 31', fecha: 'Jueves 31 de diciembre', titulo: 'Llegada, río y asado',
    pasos: [
      { t: 'Camino al Alto Biobío', d: 'Salimos a las 7:00 y paramos en Santa Bárbara por lo fresco.', l: ['barbara'] },
      { t: 'Mirador Trawün', d: 'Foto de grupo donde se juntan los dos ríos.', l: ['trawun'] },
      { t: 'Cabañas Rayen', d: 'Nos instalamos y almorzamos algo liviano.', l: ['rayen'] },
      { t: 'Tarde de río', d: 'Baño, sombra y descanso a la orilla del Queuco.' },
      { t: 'Asado de Año Nuevo', d: 'Fuego, buena mesa y brindis a medianoche.' }
    ] },
  { id: 'viernes', corto: 'Vie 1', fecha: 'Viernes 1 de enero', titulo: 'Salto Azul y estrellas',
    pasos: [
      { t: 'Mañana sin apuro', d: 'Desayuno tarde, que la noche fue larga.' },
      { t: 'Picnic en el Salto Azul', d: 'Puente colgante, sendero corto y agua turquesa. Llevar unos $4.000 por persona, en efectivo.', l: ['azul'] },
      { t: 'Tarde de río', d: 'De vuelta en la cabaña, a refrescarse.' },
      { t: 'Cartas y estrellas', d: 'Comida con lo que quedó del asado, uno, naipe español y cielo oscuro.' }
    ] },
  { id: 'sabado', corto: 'Sáb 2', fecha: 'Sábado 2 de enero', titulo: 'Vuelta con paradas',
    pasos: [
      { t: 'Desayuno con calma', d: 'El último en la cabaña, y a cargar el auto.' },
      { t: 'Mirador Nicolás S.', d: 'Linda vista antes de Ralco, casi de pasada.', l: ['nicolas'] },
      { t: 'Museo Pewenche', d: 'Una visita corta en Ralco, de pasada.', l: ['museo'] },
      { t: 'Almuerzo frente al lago', d: 'En ruta, con playa al lado para un chapuzón.', l: ['rincon', 'playa'] },
      { t: 'Mirador Huequecura', d: 'Vista al embalse, helado y artesanía.', l: ['huequecura'] },
      { t: 'Saltos de Newenko (opcional)', d: 'Cascada con poza, en vez de la playa.', l: ['newenko'] }
    ] }
];

/* Marcas compartidas de «De la casa». BASE es la dirección de la base de datos; vacía, los nombres quedan solo en el teléfono. */
const BASE = 'https://paseo-queuco-2027-default-rtdb.firebaseio.com/paseo';
const PAGINA = 'https://roqp0000-prog.github.io/paseo-ano-nuevo-2027/';

/* La lista. Cada cosa aparece una sola vez: lo personal en «Para cada uno», lo común en el resto.
   marca: 'yo' = casilla de cada teléfono; 'nombre' = se anota quién lo lleva; sin marca = solo para leer. */
const LISTAS = [
  { id: 'todos', nombre: 'Para cada uno', nota: 'Lo que cada persona lleva en su bolso.', marca: 'yo', items: [
    'Abrigo', 'Gorro de abrigo', 'Calcetines de lana', 'Jockey o gorro para el sol', 'Lentes de sol', 'Bloqueador',
    'Repelente', 'Traje de baño', 'Chalas o zapatos para el agua (hay piedras en el río; los venden en los chinos)',
    'Zapatos cómodos para caminar', 'Linterna', 'Vaso térmico', 'Cargador', 'Dinero en efectivo',
    'Higiene: cepillo y pasta de dientes, champú y jabón', 'Dipirona, ibuprofeno y parche curita',
    'Mapas descargados sin conexión'] },
  { id: 'casa', nombre: 'De la casa', nota: 'ya tienen quien las lleve.', marca: 'nombre', items: [
    'Zanahoria', 'Sacacorchos', 'Ajo', 'Sal parrillera', 'Pimienta', 'Set parrillero (bolso negro) y tabla de carne',
    'Termo', 'Platos y servicios', 'Cafetera y café', 'Té', 'Azúcar', 'Mantel', 'Vinos', 'Sábanas', 'Toallas',
    'Esponja y lavaloza', 'Cuchillo bueno (afilador)', 'Paño de cocina', 'Bastones', 'Olla', 'Sartén', 'Fuente',
    'Cocinilla, gas, etc.', 'Fuego', 'Papel aluminio', 'Bolsas de basura', 'Coolers', 'Gelpacks de hielo',
    'Copas de espumante', 'Arroz', 'Parlante'] },
  { id: 'compras', nombre: 'Compras', nota: 'Antes de salir.', items: [
    'Confort', 'Toalla nova', 'Carne: pollo, roja, cerdo y longas', 'Queso', 'Jamón', 'Mantequilla', 'Snack',
    'Cartas: uno y españolas', 'Carbón', 'Aceite', 'Harina', 'Chelas', 'Espumante', 'Cajas wazil',
    'Bidón de agua', 'Jugo o bebida', 'Atunes', 'Paltas', 'Mayo'] },
  { id: 'barbara', nombre: 'Santa Bárbara', nota: 'En la parada del jueves.', items: [
    'Papas', 'Tomate', 'Lechuga', 'Ají', 'Cilantro', 'Limones', 'Frutas', 'Cebolla', 'Morrón', 'Huevos', 'Pan'] }
];

const PREGUNTAS = [
  ['¿Qué significa Rayen?', 'Flor, en mapudungun.'],
  ['¿Qué ríos se juntan en el mirador Trawün?', 'El Queuco y el Biobío. Trawün quiere decir encuentro.'],
  ['¿De qué árbol viene el nombre pewenche?', 'De la araucaria, el pewén. Pewenche es «gente del pewén».'],
  ['¿Cuántos kilómetros hay hasta la cabaña?', 'Unos 240 desde la partida.'],
  ['¿A qué altura está la cabaña?', 'A unos 555 metros sobre el nivel del mar.'],
  ['¿En qué mes se celebra el año nuevo mapuche?', 'En junio, con el solsticio de invierno. Se llama We Tripantu.']
];

const PALABRAS = [
  ['Antü', 'Sol', 'sol'], ['Küyen', 'Luna', 'luna'], ['Ko', 'Agua', 'agua'],
  ['Rayen', 'Flor', 'flor'], ['Pewen', 'Araucaria', 'pewen'], ['Kütral', 'Fuego', 'fuego']
];

const TAREAS = ['Prende el fuego', 'Lava los platos', 'Hace el desayuno', 'Pone la música', 'Elige el primer juego',
  'Propone el brindis', 'Saca la foto de grupo', 'Reparte las cartas'];

const CLIMA = [['Jueves 31', 29, 8, 'Despejado'], ['Viernes 1', 30, 12, 'Despejado'], ['Sábado 2', 25, 12, 'Algunas nubes']];

const EMERGENCIAS = [['131', 'Ambulancia'], ['132', 'Bomberos'], ['133', 'Carabineros'], ['130', 'Incendios forestales, Conaf']];

const CONSEJOS = [
  ['En el río', 'El agua es fría y puede haber corriente. Niñas y niños, con chaleco y siempre con un adulto al lado.'],
  ['Con el fuego', 'Solo en la parrilla de la cabaña, con un balde de agua cerca, y bien apagado antes de dormir.'],
  ['En el camino', 'Hay tramos de ripio y curvas. Despacio, con el estanque lleno.'],
  ['Sin señal', 'Es posible que no haya. Descarguen antes el mapa de la zona y guarden el PDF.']
];

/* Trazado real de los caminos (datos de OpenStreetMap, calculados con OSRM) */
const RUTA = [[-73.105,-36.8402],[-73.0669,-36.797],[-72.9969,-36.8211],[-72.9492,-36.8005],[-72.9219,-36.8306],[-72.918,-36.8502],[-72.8625,-36.8575],[-72.8119,-36.8757],[-72.7424,-36.958],[-72.6384,-36.9767],[-72.5956,-36.9949],[-72.4021,-37.0408],[-72.3734,-37.0415],[-72.3922,-37.2225],[-72.3682,-37.238],[-72.3545,-37.2682],[-72.3708,-37.3566],[-72.3611,-37.3874],[-72.369,-37.4102],[-72.4089,-37.4529],[-72.4032,-37.4898],[-72.3645,-37.5204],[-72.3169,-37.5361],[-72.2823,-37.5944],[-72.2132,-37.5978],[-72.1296,-37.6234],[-72.1133,-37.6205],[-72.0806,-37.6454],[-72.0219,-37.6668],[-71.98,-37.6738],[-71.949,-37.6801],[-71.8859,-37.7007],[-71.8244,-37.7073],[-71.8052,-37.7427],[-71.7923,-37.7356],[-71.7427,-37.7652],[-71.7013,-37.775],[-71.6746,-37.8104],[-71.6764,-37.8284],[-71.6826,-37.8425],[-71.6705,-37.8543],[-71.6644,-37.8641],[-71.6449,-37.8747],[-71.6352,-37.8837],[-71.6285,-37.8827],[-71.6182,-37.8763],[-71.6125,-37.87],[-71.6112,-37.8681],[-71.6066,-37.8623],[-71.602,-37.8589],[-71.5945,-37.8547],[-71.5955,-37.8537],[-71.5909,-37.8501],[-71.5898,-37.8439],[-71.5887,-37.8408],[-71.5761,-37.8356],[-71.572,-37.8317],[-71.5661,-37.8307],[-71.5654,-37.8237],[-71.5562,-37.8185],[-71.5497,-37.8117]];
const RAMALES = [
  [[-71.5497,-37.8117],[-71.5486,-37.8092],[-71.5394,-37.799],[-71.5357,-37.7899],[-71.535,-37.7763],[-71.5296,-37.7632]],
  [[-71.6323,-37.883],[-71.6308,-37.8836],[-71.6304,-37.8841],[-71.6304,-37.8848],[-71.6296,-37.8858],[-71.6283,-37.8868],[-71.6273,-37.8866],[-71.6257,-37.8858],[-71.6248,-37.8848],[-71.6234,-37.8841],[-71.6223,-37.8812],[-71.6209,-37.881]],
  [[-71.6826,-37.8425],[-71.6918,-37.8417],[-71.6936,-37.8357],[-71.6977,-37.8316],[-71.7124,-37.8232],[-71.724,-37.8074],[-71.7395,-37.797],[-71.7555,-37.7799],[-71.7526,-37.7763],[-71.7332,-37.7802]],
  [[-71.7555,-37.7799],[-71.7645,-37.7775],[-71.7795,-37.7641],[-71.7821,-37.7577],[-71.8044,-37.7439],[-71.7932,-37.7422]]
];
