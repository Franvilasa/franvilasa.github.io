// Datos de Líneas de trabajo y métodos (Especialización).
// Solo referencia src/tipo + claves de traducción — el texto vive en src/i18n/ui.ts.
// Las 6 líneas están cerradas en 00-spec §5.2 (no reordenar sin motivo).
// Varias imágenes pueden compartir la misma línea (lineId).

export const workLines = [
  { id: 'ml', nameKey: 'specialization.lines.ml.name', icon: '/logos/icon-ml.svg' },
  { id: 'predictive', nameKey: 'specialization.lines.predictive.name', icon: '/logos/icon-prediccion.svg' },
  { id: 'econometrics', nameKey: 'specialization.lines.econometrics.name', icon: '/logos/icon-econometria.svg' },
  { id: 'abm', nameKey: 'specialization.lines.abm.name', icon: '/logos/icon-abm.svg' },
  { id: 'eda', nameKey: 'specialization.lines.eda.name', icon: '/logos/icon-pipelines.svg' },
  { id: 'trading', nameKey: 'specialization.lines.trading.name', icon: '/logos/icon-trading.svg' },
] as const;

export const workImages = [
  { src: '/lineas-trabajo/curvas_transicion.gif', type: 'image', lineId: 'ml', captionKey: 'specialization.lines.images.curvasTransicion.caption' },
  { src: '/lineas-trabajo/mapa_clubes_animado_ligero.gif', type: 'image', lineId: 'ml', captionKey: 'specialization.lines.images.mapaClubes.caption' },
  { src: '/lineas-trabajo/ml-05-cluster.JPG', type: 'image', lineId: 'ml', captionKey: 'specialization.lines.images.mlCluster.caption' },
  { src: '/lineas-trabajo/ml-01-decision-tree.png', type: 'image', lineId: 'ml', captionKey: 'specialization.lines.images.mlDecisionTree.caption' },

  { src: '/lineas-trabajo/prediccion-01-variables-macro.PNG', type: 'image', lineId: 'predictive', captionKey: 'specialization.lines.images.prediccionTuristica.caption' },
  { src: '/lineas-trabajo/predicciones_macro.PNG', type: 'image', lineId: 'predictive', captionKey: 'specialization.lines.images.prediccionMacro.caption' },

  { src: '/lineas-trabajo/predicciones_cointegracion.PNG', type: 'image', lineId: 'econometrics', captionKey: 'specialization.lines.images.cointegracionVecm.caption' },
  { src: '/lineas-trabajo/dl-04-comparativa-predictiva.PNG', type: 'image', lineId: 'econometrics', captionKey: 'specialization.lines.images.comparativaPredictiva.caption' },
  { src: '/lineas-trabajo/econometria-01-ljungbox-holtwinters.PNG', type: 'image', lineId: 'econometrics', captionKey: 'specialization.lines.images.ljungboxHoltwinters.caption' },

  { src: '/lineas-trabajo/juegos-04-juego-bayesiano.PNG', type: 'image', lineId: 'abm', captionKey: 'specialization.lines.images.juegoBayesiano.caption' },
  { src: '/lineas-trabajo/juegos-02-abm-simulacion.PNG', type: 'image', lineId: 'abm', captionKey: 'specialization.lines.images.abmSimulacion.caption' },

  { src: '/lineas-trabajo/SQL_beauty.PNG', type: 'image', lineId: 'eda', captionKey: 'specialization.lines.images.sqlBeauty.caption' },
  { src: '/lineas-trabajo/modelo_estrella.PNG', type: 'image', lineId: 'eda', captionKey: 'specialization.lines.images.modeloEstrella.caption' },

  { src: '/lineas-trabajo/trading-05-scroll-codigo.mp4', type: 'video', lineId: 'trading', captionKey: 'specialization.lines.images.botDevelopment.caption' },
  { src: '/lineas-trabajo/trading-01-bot-mt5.PNG', type: 'image', lineId: 'trading', captionKey: 'specialization.lines.images.botMt5.caption' },
  { src: '/lineas-trabajo/ml-02-lasso-cv.png', type: 'image', lineId: 'trading', captionKey: 'specialization.lines.images.lassoCv.caption' },
] as const;
