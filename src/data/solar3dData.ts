export interface SolarLayer {
  id: string;
  name: string;
  color: string;
  radius: number;
  temp: string;
  span: string;
  desc: string;
  earth: string;
}

export const SOLAR_LAYERS: SolarLayer[] = [
  {
    id: 'core',
    name: 'Núcleo',
    color: '#fff8d6',
    radius: 0.25,
    temp: '15.000.000 K',
    span: '0% – 25% del radio',
    desc: 'Es el motor energético del Sol. Bajo presiones de ~2,5 × 10¹¹ atm y densidades de ~150 g/cm³, la cadena protón-protón fusiona 4 núcleos de hidrógeno en 1 de helio (E = mc²).',
    earth:
      'Convierte ~4 millones de toneladas de masa en energía por segundo, sosteniendo la luminosidad que hace posible la vida.',
  },
  {
    id: 'radiative',
    name: 'Zona radiativa',
    color: '#ff9d2e',
    radius: 0.7,
    temp: '2–7 millones K',
    span: '25% – 70% del radio',
    desc: 'La energía viaja por difusión electromagnética: los fotones son absorbidos y reemitidos constantemente por iones y electrones libres en un plasma extremadamente denso.',
    earth:
      'Cada fotón sigue un recorrido errático en zigzag que puede tardar miles o millones de años en salir hacia la superficie.',
  },
  {
    id: 'convective',
    name: 'Zona convectiva',
    color: '#e65b1c',
    radius: 0.96,
    temp: 'Hasta ~5.778 K',
    span: '70% – 100% del radio',
    desc: 'El plasma caliente asciende por ser menos denso, libera calor y luz al llegar a la superficie, se enfría y vuelve a descender formando celdas de convección continuas.',
    earth:
      'Es el mismo principio físico de las corrientes térmicas que forman nubes y tormentas en la atmósfera terrestre.',
  },
  {
    id: 'photosphere',
    name: 'Fotosfera',
    color: '#ffcf54',
    radius: 1.0,
    temp: '~5.778 K',
    span: 'Superficie visible',
    desc: 'Es la capa densa y opaca desde donde emana la mayor parte de la luz solar. Presenta granulación y manchas solares más frías (~3.800 K) asociadas a campos magnéticos intensos.',
    earth:
      'Su luz visible (400–700 nm) impulsa la fotosíntesis y permite nuestra visión; la radiación IR (>700 nm) aporta calor.',
  },
  {
    id: 'chromosphere',
    name: 'Cromosfera',
    color: '#e85d75',
    radius: 1.06,
    temp: '6.000 – 20.000 K',
    span: 'Capa intermedia rosada',
    desc: 'Una región tenue y rosada visible durante los eclipses solares totales. Se caracteriza por eyecciones rápidas de gas llamadas espículas.',
    earth:
      'Permite estudiar cómo la temperatura solar vuelve a subir bruscamente al alejarnos de la fotosfera.',
  },
  {
    id: 'corona',
    name: 'Corona',
    color: '#ffe8a8',
    radius: 1.38,
    temp: 'Millones de K',
    span: 'Atmósfera exterior',
    desc: 'Extremadamente caliente y de muy baja densidad, calentada por reconexión magnética y ondas de Alfvén. Contiene elementos muy ionizados (Fe X–XIV).',
    earth:
      'Se expande continuamente generando el viento solar (300–800 km/s), origen de auroras polares y tormentas geomagnéticas.',
  },
];

export interface SolarQuizItem {
  q: string;
  opts: string[];
  ans: number;
  exp: string;
}

export const SOLAR_QUIZ: SolarQuizItem[] = [
  {
    q: '¿Cuál es la temperatura aproximada del núcleo solar donde ocurre la fusión nuclear?',
    opts: [
      '5.778 Kelvin',
      '15 millones de Kelvin',
      '20.000 Kelvin',
      '3.800 Kelvin',
    ],
    ans: 1,
    exp: 'Correcto: en el núcleo se alcanzan ~15 millones de K, permitiendo la cadena protón-protón.',
  },
  {
    q: '¿Qué banda de radiación ultravioleta bloquea casi por completo la capa de ozono?',
    opts: [
      'UVA (320–400 nm)',
      'Luz visible (400–700 nm)',
      'UVC (100–280 nm)',
      'Infrarrojo (>700 nm)',
    ],
    ans: 2,
    exp: 'Exacto: la capa de ozono bloquea casi todo el UVC y la mayoría del UVB.',
  },
  {
    q: '¿Por qué un fotón tarda millones de años en atravesar la zona radiativa?',
    opts: [
      'Porque la gravedad solar lo detiene',
      'Porque es absorbido y reemitido continuamente por el plasma denso',
      'Porque solo viaja en línea recta',
      'Porque el Sol no emite luz en esa capa',
    ],
    ans: 1,
    exp: 'Correcto: su camino en zigzag por difusión electromagnética demora millones de años.',
  },
  {
    q: '¿Cuánto dura el ciclo magnético completo del Sol (incluyendo la inversión N ↔ S)?',
    opts: ['1 año', '5,5 años', '11 años', '22 años'],
    ans: 3,
    exp: 'Exacto: el ciclo de actividad (Schwabe) dura ~11 años y el magnético completo ~22 años.',
  },
  {
    q: '¿Cuál es la clase más potente en la escala de rayos X de las erupciones solares?',
    opts: ['Clase A', 'Clase C', 'Clase M', 'Clase X'],
    ans: 3,
    exp: '¡Bien! La escala va de A, B, C, M hasta X, siendo la clase X la más energética.',
  },
];
