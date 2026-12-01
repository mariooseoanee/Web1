export interface WatchSpec {
  label: string;
  value: string;
}

export interface Timepiece {
  id: string;
  shortLabel: string;
  family: string;
  name: string;
  reference: string;
  availability: string;
  summary: string;
  description: string;
  image: string;
  alt: string;
  detailImage: string;
  detailAlt: string;
  specs: WatchSpec[];
}

export interface CalibreDetailMetric {
  label: string;
  value: string;
}

export interface CalibreCraftItem {
  id: string;
  title: string;
  summary: string;
  metrics: CalibreDetailMetric[];
}

export interface ManufacturePillar {
  title: string;
  description: string;
}

export interface BoutiqueLocation {
  city: string;
  address: string;
  hours: string;
}

export const TIMEPIECES: Timepiece[] = [
  {
    id: 'perpetual-calendar',
    shortLabel: 'Perpetual Calendar',
    family: 'Royal Oak',
    name: 'Royal Oak Perpetual Calendar',
    reference: 'Ref. 26685XT.OO.1320XT.01',
    availability: 'Precio bajo consulta',
    summary:
      'Estrena el calibre calado 7139 con calendario perpetuo intuitivo, fases lunares astronómicas y caja en titanio y BMG.',
    description:
      'Concebido para ajustar todas las indicaciones desde una sola corona sin correctores laterales, exhibe subesferas de zafiro ahumado sobre puentes biselados a mano.',
    image: '/images/watches/calenderperpetual.avif',
    alt: 'Audemars Piguet Royal Oak Perpetual Calendar en titanio con esfera esqueletizada y fase lunar astronómica.',
    detailImage: '/images/watches/detail_calenderperpetual.avif',
    detailAlt:
      'Primer plano de la esfera calada del Royal Oak Perpetual Calendar mostrando subesferas, puentes rodiados y fase lunar.',
    specs: [
      { label: 'Caja', value: 'Titanio y BMG de 41 mm' },
      { label: 'Esfera', value: 'Zafiro ahumado esqueletizado' },
      { label: 'Calibre', value: 'Manufactura 7139 perpetuo' },
      { label: 'Reserva de marcha', value: '55 horas' },
      { label: 'Hermeticidad', value: '50 metros' },
      { label: 'Referencia', value: '26685XT.OO.1320XT.01' },
    ],
  },
  {
    id: 'royal-oak-selfwinding',
    shortLabel: 'Royal Oak Oro',
    family: 'Royal Oak',
    name: 'Royal Oak Selfwinding',
    reference: 'Ref. 15550BA.OO.1356BA.01',
    availability: 'Precio bajo consulta',
    summary:
      'Oro amarillo de 18 quilates y esfera verde esmeralda profunda en proporciones equilibradas de 37 mm.',
    description:
      'El contraste entre el cepillado vertical del oro amarillo, los ocho tornillos hexagonales de oro blanco y la esfera verde mineral actualiza un icono de 1972.',
    image: '/images/watches/oakselfwinding.avif',
    alt: 'Audemars Piguet Royal Oak Selfwinding en oro amarillo con esfera verde esmeralda.',
    detailImage: '/images/watches/detail_oakselfwinding.avif',
    detailAlt:
      'Detalle del bisel octogonal en oro amarillo cepillado y esfera verde esmeralda del Royal Oak Selfwinding.',
    specs: [
      { label: 'Caja', value: 'Oro amarillo 18 quilates de 37 mm' },
      { label: 'Esfera', value: 'Verde esmeralda lacada' },
      { label: 'Calibre', value: 'Manufactura 5900 automático' },
      { label: 'Reserva de marcha', value: '60 horas' },
      { label: 'Hermeticidad', value: '50 metros' },
      { label: 'Referencia', value: '15550BA.OO.1356BA.01' },
    ],
  },
  {
    id: 'concept-flying-tourbillon',
    shortLabel: 'Concept Tourbillon',
    family: 'Royal Oak Concept',
    name: 'Royal Oak Concept Flying Tourbillon',
    reference: 'Ref. 26656TI.GG.D002CA.01',
    availability: 'Precio bajo consulta',
    summary:
      'Caja facetada de titanio arenado, fondo negro aventurina y jaula de tourbillon volante en contraste carmesí.',
    description:
      'La arquitectura contemporánea del Concept enmarca el calibre 2978 de cuerda manual con geometrías asimétricas y un tourbillon suspendido a las seis en punto.',
    image: '/images/watches/flying.avif',
    alt: 'Audemars Piguet Royal Oak Concept Flying Tourbillon en titanio arenado con jaula roja a las seis.',
    detailImage: '/images/watches/detail_flying.avif',
    detailAlt:
      'Detalle macro del tourbillon volante carmesí y puentes esqueletizados del Royal Oak Concept Flying Tourbillon.',
    specs: [
      { label: 'Caja', value: 'Titanio arenado de 43 mm' },
      { label: 'Esfera', value: 'Calada con aventurina negra' },
      { label: 'Calibre', value: 'Manufactura 2978 manual' },
      { label: 'Reserva de marcha', value: '72 horas' },
      { label: 'Hermeticidad', value: '100 metros' },
      { label: 'Referencia', value: '26656TI.GG.D002CA.01' },
    ],
  },
  {
    id: 'serena-williams',
    shortLabel: 'Serena Williams',
    family: 'Royal Oak',
    name: 'Royal Oak Selfwinding Chronograph "Serena Williams" Limited Edition',
    reference: 'Ref. 26240CB.OO.1320CB.01',
    availability: 'Precio bajo consulta',
    summary:
      'Cerámica blanca satinada y esfera de nácar rosa luminoso con tres contadores de cronógrafo integrados.',
    description:
      'Esta edición limitada une la arquitectura octogonal del Royal Oak con cerámica blanca de alta resistencia, ángulos pulidos a espejo y una esfera mineral irrepetible.',
    image: '/images/watches/serenaw.avif',
    alt: 'Audemars Piguet Royal Oak Selfwinding Chronograph Serena Williams Limited Edition en cerámica blanca y esfera rosa.',
    detailImage: '/images/watches/detail_serenaw.avif',
    detailAlt:
      'Primer plano de la esfera en nácar rosa y bisel de cerámica blanca satinada de la edición Serena Williams.',
    specs: [
      { label: 'Caja', value: 'Cerámica blanca de 41 mm' },
      { label: 'Esfera', value: 'Nácar rosa texturizado' },
      { label: 'Calibre', value: 'Manufactura 4401 flyback' },
      { label: 'Reserva de marcha', value: '70 horas' },
      { label: 'Hermeticidad', value: '50 metros' },
      { label: 'Referencia', value: '26240CB.OO.1320CB.01' },
    ],
  },
  {
    id: 'jumbo-openworked',
    shortLabel: '"Jumbo" Openworked',
    family: 'Royal Oak',
    name: 'Royal Oak "Jumbo" Extra-Thin Openworked',
    reference: 'Ref. 16204XT.OO.1240XT.01',
    availability: 'Precio bajo consulta',
    summary:
      'Titanio y vidrio metálico BMG en una caja extraplana que revela cada puente rodiado calado a mano.',
    description:
      'El calibre 7124 calado convierte la mecánica interna en la propia esfera, equilibrando ligereza extrema en titanio con el brillo técnico del Bulk Metallic Glass.',
    image: '/images/watches/jumbo.avif',
    alt: 'Audemars Piguet Royal Oak Jumbo Extra-Thin Openworked en titanio con movimiento esqueleto rodiado.',
    detailImage: '/images/watches/detail_jumbo.avif',
    detailAlt:
      'Detalle de los puentes rodiados y barrilete calado del Royal Oak Jumbo Extra-Thin Openworked.',
    specs: [
      { label: 'Caja', value: 'Titanio y BMG de 39 mm' },
      { label: 'Esfera', value: 'Calada rodiada con índices negros' },
      { label: 'Calibre', value: 'Manufactura 7124 extraplano' },
      { label: 'Reserva de marcha', value: '57 horas' },
      { label: 'Hermeticidad', value: '50 metros' },
      { label: 'Referencia', value: '16204XT.OO.1240XT.01' },
    ],
  },
  {
    id: 'code-1159-selfwinding',
    shortLabel: 'Code 11.59',
    family: 'Code 11.59',
    name: 'Code 11.59 by Audemars Piguet Selfwinding',
    reference: 'Ref. 15210BA.OO.A002CR.01',
    availability: 'Precio bajo consulta',
    summary:
      'Oro amarillo cepillado, asas caladas y esfera radial ahumada bajo cristal de zafiro de doble curvatura.',
    description:
      'Detrás de su silueta redonda se oculta una carrura octogonal pulida a mano. El grabado concéntrico de la esfera dirige la luz desde el centro hacia el realce graduado.',
    image: '/images/watches/selfwinding.avif',
    alt: 'Code 11.59 by Audemars Piguet Selfwinding en oro amarillo con esfera gris ahumada y correa de piel oscura.',
    detailImage: '/images/watches/detail_selfwinding.avif',
    detailAlt:
      'Primer plano del grabado radial ahumado y caja en oro amarillo del Code 11.59 by Audemars Piguet Selfwinding.',
    specs: [
      { label: 'Caja', value: 'Oro amarillo 18 quilates de 41 mm' },
      { label: 'Esfera', value: 'Radial gris ahumado' },
      { label: 'Calibre', value: 'Manufactura 4302 automático' },
      { label: 'Reserva de marcha', value: '70 horas' },
      { label: 'Hermeticidad', value: '30 metros' },
      { label: 'Referencia', value: '15210BA.OO.A002CR.01' },
    ],
  },
];

export const CALIBRE_DETAILS: CalibreCraftItem[] = [
  {
    id: 'calibre-7139',
    title: 'Calibre 7139 calendario perpetuo',
    summary:
      'Presentado en la colección 2026 para simplificar el ajuste del calendario perpetuo desde la corona, eliminando pulsadores en el flanco de la caja y manteniendo el grosor extraplano.',
    metrics: [
      { label: 'Diámetro', value: '29,6 mm' },
      { label: 'Grosor', value: '4,1 mm' },
      { label: 'Frecuencia', value: '28.800 alt/h' },
      { label: 'Reserva', value: '55 horas' },
    ],
  },
  {
    id: 'calibre-7124',
    title: 'Calibre 7124 calado extraplano',
    summary:
      'Cada puente se recorta y bisela manualmente en Le Brassus para abrir paso a la luz a través del barrilete calado y el tren de engranajes sin perder rigidez estructural.',
    metrics: [
      { label: 'Diámetro', value: '29,6 mm' },
      { label: 'Grosor', value: '2,7 mm' },
      { label: 'Rubíes', value: '31 rubíes' },
      { label: 'Componentes', value: '211 piezas' },
    ],
  },
  {
    id: 'calibre-2978',
    title: 'Calibre 2978 tourbillon volante',
    summary:
      'Su jaula de titanio ultraligera gira en sesenta segundos suspendida por debajo sin puente superior, permitiendo una vista despejada del órgano regulador y su acabado carmesí.',
    metrics: [
      { label: 'Cuerda', value: 'Manual' },
      { label: 'Frecuencia', value: '21.600 alt/h' },
      { label: 'Reserva', value: '72 horas' },
      { label: 'Tolerancia', value: '0,01 mm' },
    ],
  },
];

export const MANUFACTURE_PILLARS: ManufacturePillar[] = [
  {
    title: 'Independencia familiar desde 1875',
    description:
      'Audemars Piguet sigue en manos de las familias fundadoras en el valle de Joux. Esta continuidad permite investigar calibres complejos durante años sin responder a ciclos trimestrales.',
  },
  {
    title: 'Acabado manual en cada arista',
    description:
      'Incluso los componentes ocultos bajo la esfera reciben perlado, estirado de flancos y biselado artesanal. La luz debe deslizarse sin interrupciones por cada encuentro metálico.',
  },
  {
    title: 'Restauración a lo largo de generaciones',
    description:
      'El taller de restauración conserva archivos originales, herramientas de época y capacidad para fabricar piezas únicas de relojes creados hace más de un siglo.',
  },
];

export const BOUTIQUES: BoutiqueLocation[] = [
  {
    city: 'Le Brassus',
    address: 'Route de France 16, 1348 Le Brassus, Suiza',
    hours: 'Lunes a viernes, 09:30 a 18:00',
  },
  {
    city: 'Ginebra',
    address: 'Rue du Rhône 42, 1204 Ginebra, Suiza',
    hours: 'Lunes a sábado, 10:00 a 18:30',
  },
  {
    city: 'Madrid',
    address: 'Calle de José Ortega y Gasset 18, 28006 Madrid',
    hours: 'Lunes a sábado, 10:30 a 20:00',
  },
];
