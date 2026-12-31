export const WHATSAPP_NUMBER = '543772636749';
export const AUTHOR_EMAIL = 'albertomartinwhite@gmail.com';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_LINKS = {
  general: buildWhatsAppUrl(
    'Hola Dr. Martin White, quiero solicitar el PDF de Anatomía Solar (30 páginas) con los 2 cuadernillos prácticos de regalo y el bono 3D.'
  ),
  workbooks: buildWhatsAppUrl(
    'Hola Dr. Martin White, quiero pedir Anatomía Solar con los 2 cuadernillos de entrenamiento matemáticos de regalo y el bono 3D.'
  ),
  educator: buildWhatsAppUrl(
    'Hola, soy docente/estudiante y quiero adquirir la guía visual Anatomía Solar con los 2 cuadernillos de regalo.'
  ),
  inquiry: buildWhatsAppUrl(
    'Hola, tengo una consulta sobre el libro Anatomía Solar (30 páginas) y los cuadernillos de regalo.'
  ),
} as const;

export interface GalleryItem {
  id: string;
  code: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  isCover?: boolean;
}

export const BOOK_COVER: GalleryItem = {
  id: 'portada',
  code: 'Portada',
  title: 'Anatomía Solar — Edición Corregida',
  caption: 'Portada oficial del libro digital de 30 páginas por Bioq. Dr. Martin White · Futura Biotech.',
  src: '/images/portada-anatomia-solar.jpg',
  alt: 'Portada del libro Anatomía Solar de Bioq. Dr. Martin White',
  isCover: true,
};

export const PREVIEW_PLATES: GalleryItem[] = [
  {
    id: 'lamina-01',
    code: '01',
    title: 'Anatomía Solar',
    caption: 'Estructura interna y atmosférica completa con temperaturas de referencia del núcleo y la fotosfera.',
    src: '/images/lamina-01-anatomia-solar.jpg',
    alt: 'Lámina 01 Anatomía Solar',
  },
  {
    id: 'lamina-08',
    code: '08',
    title: 'Erupciones Solares',
    caption: 'Reconexión magnética, eyecciones de masa coronal y clasificación científica de clases A a X.',
    src: '/images/lamina-08-erupciones-solares.jpg',
    alt: 'Lámina 08 Erupciones Solares',
  },
];

export const ALL_LIGHTBOX_ITEMS: GalleryItem[] = [BOOK_COVER, ...PREVIEW_PLATES];

export interface StatItem {
  value: string;
  label: string;
}

export const STATS: StatItem[] = [
  { value: '30', label: 'Páginas en PDF de alta legibilidad' },
  { value: '16', label: 'Láminas visuales fondo negro y dorado' },
  { value: '13', label: 'Capítulos con datos clave y repaso' },
  { value: '2 + 3D', label: '2 cuadernillos de regalo y Plataforma 3D' },
];

export interface WorkbookChallengeItem {
  index: string;
  title: string;
  detail: string;
}

export const WORKBOOK_CHALLENGES: WorkbookChallengeItem[] = [
  {
    index: '01',
    title: 'Fusión termonuclear en el núcleo solar',
    detail: 'Cálculo energético y verificación de escala física.',
  },
  {
    index: '02',
    title: 'Penetración fotónica UV en la epidermis',
    detail: 'Atenuación exponencial y dosis acumulada por cálculo integral.',
  },
  {
    index: '03',
    title: 'Asimilación diaria de CO₂ en las hojas',
    detail: 'Modelado de flujos metabólicos y lectura crítica de gráficas.',
  },
  {
    index: '04',
    title: 'Balance térmico en animal ectotermo',
    detail: 'Integración de variables físicas y fisiológicas.',
  },
  {
    index: '05',
    title: 'Columna estratosférica de ozono',
    detail: 'Perfiles de densidad expresados en Unidades Dobson.',
  },
];

export const WORKBOOK_FEATURES: string[] = [
  'Consignas prácticas listas para resolver',
  'Resoluciones verificadas paso a paso',
  'Esquemas visuales de alto rigor técnico',
  'Ejemplos similares de aplicación real',
];

export interface AudienceItem {
  index: string;
  title: string;
  description: string;
}

export const AUDIENCE_ITEMS: AudienceItem[] = [
  {
    index: '01',
    title: 'Estudiantes',
    description:
      'Ideal para secundaria y primeros años universitarios: entendé fusión nuclear, radiación UV/IR, magnetismo y clima espacial en minutos.',
  },
  {
    index: '02',
    title: 'Docentes de ciencias',
    description:
      'Llevate láminas limpias en alta resolución listas para proyectar en el aula o compartir con tus alumnos sin perder horas diseñando.',
  },
  {
    index: '03',
    title: 'Curiosos y divulgadores',
    description:
      'Rigor técnico explicado con estética editorial moderna, fondo oscuro descansado para la vista y ejemplos reales de la Tierra.',
  },
];

export interface IncludeItem {
  title: string;
  description: string;
  metric: string;
}

export const INCLUDE_ITEMS: IncludeItem[] = [
  {
    title: '16 láminas visuales de alto impacto',
    description: 'Portada, índice visual, 13 infografías temáticas y página de cierre en fondo negro y dorado.',
    metric: '16 láminas',
  },
  {
    title: '13 páginas editoriales de texto corregido',
    description: 'Tipografía amplia en blanco sobre negro para leer cómodo en celular, tablet o computadora.',
    metric: '13 páginas',
  },
  {
    title: 'Indicadores físicos resumidos',
    description: 'Temperaturas, longitudes de onda, velocidades del viento solar y escalas de rayos X.',
    metric: 'Datos SI',
  },
  {
    title: 'Dato clave y pregunta de repaso en cada tema',
    description: 'Cada capítulo conecta la teoría con la Tierra e incluye una pregunta para estudiar o debatir.',
    metric: '13 guías',
  },
];

export type ChapterCategory = 'Todas' | 'Estructura interna' | 'Atmósfera' | 'Actividad magnética' | 'Síntesis';

export interface ChapterItem {
  number: string;
  title: string;
  description: string;
  category: Exclude<ChapterCategory, 'Todas'>;
  previewId?: string;
}

export const CHAPTER_CATEGORIES: ChapterCategory[] = [
  'Todas',
  'Estructura interna',
  'Atmósfera',
  'Actividad magnética',
  'Síntesis',
];

export const CHAPTERS: ChapterItem[] = [
  {
    number: '01',
    title: 'Anatomía solar',
    description: 'Visión integral de las seis capas internas y atmosféricas.',
    category: 'Síntesis',
    previewId: 'lamina-01',
  },
  {
    number: '02',
    title: 'Rayos solares',
    description: 'Espectro UVA, UVB, UVC, visible, IR y capa de ozono.',
    category: 'Atmósfera',
  },
  {
    number: '03',
    title: 'Núcleo solar',
    description: 'Fusión nuclear, cadena protón-protón y E = mc².',
    category: 'Estructura interna',
  },
  {
    number: '04',
    title: 'Zona radiativa',
    description: 'El lento viaje de los fotones durante millones de años.',
    category: 'Estructura interna',
  },
  {
    number: '05',
    title: 'Zona convectiva',
    description: 'Celdas de plasma en movimiento y granulación fotosférica.',
    category: 'Estructura interna',
  },
  {
    number: '06',
    title: 'Atmósfera solar',
    description: 'Fotosfera, cromosfera, espículas y corona.',
    category: 'Atmósfera',
  },
  {
    number: '07',
    title: 'Manchas solares',
    description: 'Umbra, penumbra, campos magnéticos y ciclo de Schwabe.',
    category: 'Actividad magnética',
  },
  {
    number: '08',
    title: 'Erupciones solares',
    description: 'Reconexión magnética, CMEs y escala clases A a X.',
    category: 'Actividad magnética',
    previewId: 'lamina-08',
  },
  {
    number: '09',
    title: 'Viento solar',
    description: 'Viento lento vs. rápido, magnetósfera y auroras polares.',
    category: 'Atmósfera',
  },
  {
    number: '10',
    title: 'Ciclo solar de 11 años',
    description: 'Mínimo, máximo e inversión polar de 22 años.',
    category: 'Actividad magnética',
  },
  {
    number: '11',
    title: 'Magnetismo solar',
    description: 'Efecto dínamo y rotación diferencial.',
    category: 'Actividad magnética',
  },
  {
    number: '12',
    title: 'Corona solar',
    description: 'Calentamiento extremo, Fe X–XIV y ondas de Alfvén.',
    category: 'Atmósfera',
  },
  {
    number: '13',
    title: 'Qué es el Sol',
    description: 'Síntesis final, hidrógeno, helio y rol vital en el sistema solar.',
    category: 'Síntesis',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Cómo recibo el PDF después de comprarlo?',
    answer:
      'Tocás cualquier botón verde de compra para pagar de forma segura en Hotmart con entrega digital inmediata, o si preferís coordinar por WhatsApp presiona los enlaces de consulta y te ayudo personalmente.',
  },
  {
    question: '¿Se puede leer en celular o proyectar en clase?',
    answer:
      'Sí. Las 30 páginas tienen fondo negro de alto contraste y texto blanco amplio, pensadas para verse nítidas en celular, tablet, computadora o proyector.',
  },
  {
    question: '¿Necesito conocimientos avanzados de física?',
    answer:
      'No. Todos los capítulos están redactados en lenguaje claro, acompañados por láminas visuales y conexiones cotidianas con la Tierra.',
  },
  {
    question: '¿Puedo hacer una consulta antes de comprar?',
    answer:
      'Claro, escribime directo por WhatsApp presionando el botón de abajo y te respondo personalmente.',
  },
];
