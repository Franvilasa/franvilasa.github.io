// Datos de Proyectos.
// Mismo patrón que src/data/workLines.ts: solo estructura + claves de
// traducción — el texto vive en src/i18n/ui.ts (projects.items.{id}.*).
//
// El ORDEN de esta lista ES el orden de aparición en la página — se
// reordena a mano moviendo entradas, no hay campo "order" separado.
//
// Campos opcionales (se omiten si no aplican a un proyecto):
//   eyebrowKey  → etiqueta corta sobre el título (jerarquía en prueba,
//                 ver 01-spec §3.3 — no aplicar a todos por sistema).
//   cta         → botón de color, pensado para el proyecto estrella.
//   viewer      → visor embebido. type: 'iframe' | 'gallery'.
//   pdfUrl      → ruta a public/docs/projects/{id}/archivo.pdf si aplica.
//   image       → opcional: algunos proyectos (como este) usan solo el
//                 visor embebido, sin imagen de portada.
//
// Recordatorio (01-spec §3.6): título/descripción NUNCA revelan
// procedencia institucional o laboral — solo tema/técnica.

export interface Project {
  id: string;
  titleKey: string;
  bodyKey: string;
  eyebrowKey?: string;
  image?: string;
  cta?: { labelKey: string; url: string };
  viewer?: { type: 'iframe' | 'gallery'; url: string };
  pdfUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'simulador-abm',
    titleKey: 'projects.items.simulador-abm.title',
    bodyKey: 'projects.items.simulador-abm.body',
    eyebrowKey: 'projects.items.simulador-abm.eyebrow',
    image: '/images/projects/simulador-abm/portada.jpg',
    cta: {
      labelKey: 'projects.items.simulador-abm.cta',
      // PENDIENTE: sustituir por la URL real del simulador en Render.
      url: 'https://simulador-patrones-abm.vercel.app/',
    },
    // viewer eliminado — el iframe cargaba el simulador real y ejecutaba
    // simulaciones dentro de la card. Con imagen de portada + botón
    // "Ver en vivo" es suficiente; no duplicar el acceso.
  },
  {
    id: 'convergencia-causalidad',
    titleKey: 'projects.items.convergencia-causalidad.title',
    bodyKey: 'projects.items.convergencia-causalidad.body',
    // sin image: este proyecto usa solo el visor embebido del PDF.
    viewer: {
      type: 'iframe',
      url: '/docs/projects/convergencia-causalidad/convergencia-causalidad.pdf',
    },
    pdfUrl: '/docs/projects/convergencia-causalidad/convergencia-causalidad.pdf',
  },
];
