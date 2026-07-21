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
//   viewer      → visor embebido.
//                 - type: 'iframe' → un único documento (PDF) embebido.
//                 - type: 'gallery' → imagen de portada clicable que
//                   abre un modal (dialog nativo) con la portada +
//                   `urls` en grid, sin salir del sitio. Implementado
//                   en ProjectCard.astro (sesión trading-cuantitativo).
//                   El clic en la imagen abre el modal; el `cta`, si
//                   existe, es una acción aparte con link directo
//                   hacia afuera (ej. Darwinex).
//   pdfUrl      → ruta a public/docs/projects/{id}/archivo.pdf si aplica.
//   image       → opcional: algunos proyectos usan solo el visor
//                 embebido, sin imagen de portada.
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
  viewer?:
    | { type: 'iframe'; url: string }
    | { type: 'gallery'; urls: string[] };
  pdfUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'simulador-abm',
    titleKey: 'projects.items.simulador-abm.title',
    bodyKey: 'projects.items.simulador-abm.body',
    // eyebrowKey: 'projects.items.simulador-abm.eyebrow',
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
    id: 'trading-cuantitativo',
    titleKey: 'projects.items.trading-cuantitativo.title',
    bodyKey: 'projects.items.trading-cuantitativo.body',
    // Portada local — colocar el archivo tal cual, extensión en
    // mayúsculas incluida (case-sensitive en GitHub Pages):
    // public/images/projects/trading-cuantitativo/jtbb_max_historico.PNG
    image: '/images/projects/trading-cuantitativo/jtbb_max_historico.PNG',
    viewer: {
      type: 'gallery',
      // Hotlink directo a los widgets de Darwinex (decisión de sesión:
      // se prefiere que se actualicen solos frente a captura fija).
      // Riesgo asumido: depende de que Darwinex no mueva/bloquee estas URLs.
      // Clic en la portada abre un modal (ProjectCard.astro) con la
      // portada + estas 3 imágenes en grid, sin salir del sitio. El
      // botón cta, aparte, sigue yendo directo a Darwinex.
      urls: [
        'https://prodx-widgets.s3-eu-west-1.amazonaws.com/JTBB.5.8-widgets-darwin-summary-darwin-all-bg-transparent-m-es.png',
        'https://prodx-widgets.s3-eu-west-1.amazonaws.com/JTBB.5.8-widgets-darwin-chart-darwin-all-bg-transparent-l-es.png',
        'https://prodx-widgets.s3-eu-west-1.amazonaws.com/JTBB.5.8-widgets-darwin-return-darwin-all-bg-transparent-0-es.png',
      ],
    },
    cta: {
      labelKey: 'projects.items.trading-cuantitativo.cta',
      // Sin los utm_ individuales de cada widget (ya no hay clic por
      // imagen). Si se quiere atribución propia, añadir aquí algo como
      // ?utm_source=portfolio&utm_medium=referral.
      url: 'https://www.darwinexzero.com/es/darwin/JTBB/performance',
    },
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
  {
    id: 'inteligencia-negocio',
    titleKey: 'projects.items.inteligencia-negocio.title',
    bodyKey: 'projects.items.inteligencia-negocio.body',
    viewer: {
      type: 'iframe',
      url: '/docs/projects/inteligencia-negocio/consultoria_bi_Altadis.pdf',
    },
    pdfUrl: '/docs/projects/inteligencia-negocio/consultoria_bi_Altadis.pdf',
  },
  {
    id: 'demandas-espanolas',
    titleKey: 'projects.items.demandas-espanolas.title',
    bodyKey: 'projects.items.demandas-espanolas.body',
    viewer: {
      type: 'iframe',
      url: '/docs/projects/demandas-espanolas/TACTIOMETRO2025.pdf',
    },
    pdfUrl: '/docs/projects/demandas-espanolas/TACTIOMETRO2025.pdf',
  },
  {
    id: 'trading-bot',
    titleKey: 'projects.items.trading-bot.title',
    bodyKey: 'projects.items.trading-bot.body',
    viewer: {
      type: 'iframe',
      url: '/docs/projects/trading-bot/trading_bot.pdf',
    },
    pdfUrl: '/docs/projects/trading-bot/trading_bot.pdf',
  },
  {
    id: 'arima-vs-vecm',
    titleKey: 'projects.items.arima-vs-vecm.title',
    bodyKey: 'projects.items.arima-vs-vecm.body',
    viewer: {
      type: 'iframe',
      url: '/docs/projects/arima-vs-vecm/ARIMA_vs_VECM.pdf',
    },
    pdfUrl: '/docs/projects/arima-vs-vecm/ARIMA_vs_VECM.pdf',
  },
  {
    id: 'llegadas-turisticas',
    titleKey: 'projects.items.llegadas-turisticas.title',
    bodyKey: 'projects.items.llegadas-turisticas.body',
    viewer: {
      type: 'iframe',
      url: '/docs/projects/llegadas-turisticas/quarto_estudio_llegadas_turisticas.pdf',
    },
    pdfUrl: '/docs/projects/llegadas-turisticas/quarto_estudio_llegadas_turisticas.pdf',
  },
];
