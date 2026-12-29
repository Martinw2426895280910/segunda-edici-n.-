export const WHATSAPP_NUMBER = '543772636749';
export const WHATSAPP_DISPLAY = '+54 3772636749';
export const AUTHOR_EMAIL = 'albertomartinwhite@gmail.com';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_LINKS = {
  general: buildWhatsAppUrl(
    'Hola Dr. Martin White, quiero solicitar el PDF de Anatomía Solar (30 páginas) con el bono 3D.'
  ),
  educator: buildWhatsAppUrl(
    'Hola, soy docente/estudiante y quiero adquirir la guía visual Anatomía Solar.'
  ),
  inquiry: buildWhatsAppUrl(
    'Hola, tengo una consulta sobre el libro Anatomía Solar (30 páginas).'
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
    id: 'lamina-02',
    code: '02',
    title: 'Rayos Solares',
    caption: 'Espectro UVA, UVB, UVC, luz visible, infrarrojo y protección natural de la capa de ozono.',
    src: '/images/lamina-02-rayos-solares.jpg',
    alt: 'Lámina 02 Rayos Solares',
  },
  {
    id: 'lamina-04',
    code: '04',
    title: 'Zona Radiativa',
    caption: 'El lento viaje aleatorio de los fotones a través de capas de plasma extremadamente densas.',
    src: '/images/lamina-04-zona-radiativa.jpg',
    alt: 'Lámina 04 Zona Radiativa',
  },
  {
    id: 'lamina-08',
    code: '08',
    title: 'Erupciones Solares',
    caption: 'Reconexión magnética, eyecciones de masa coronal y clasificación científica de clases A a X.',
    src: '/images/lamina-08-erupciones-solares.jpg',
    alt: 'Lámina 08 Erupciones Solares',
  },
  {
    id: 'lamina-11',
    code: '11',
    title: 'Magnetismo Solar',
    caption: 'Efecto dínamo, rotación diferencial del plasma e inversión polar del campo magnético.',
    src: '/images/lamina-11-magnetismo-solar.jpg',
    alt: 'Lámina 11 Magnetismo Solar',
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
  { value: '1 Bono', label: 'Acceso a Plataforma Solar 3D' },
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
    previewId: 'lamina-02',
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
    previewId: 'lamina-04',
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
    previewId: 'lamina-11',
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
    question: '¿Cómo recibo el PDF después de solicitarlo?',
    answer:
      'Tocás cualquier botón verde de WhatsApp, me enviás el mensaje automático y coordinamos el pago y el envío inmediato del archivo PDF de 30 páginas.',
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
      'Claro, escribime directo al WhatsApp +543772636749 usando el botón de abajo y te respondo personalmente.',
  },
];
