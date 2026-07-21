export const languages = {
  es: 'Español',
  en: 'English',
 };
 
 export const defaultLang = 'es';
 
 export const ui = {
  es: {
    'nav.home': 'Inicio',
    'nav.specialization': 'Especialización',
    'nav.projects': 'Proyectos',
    'nav.contact': 'Contacto',
 
    'home.hero.title': 'Investigación Económica y Análisis de Datos',
    'home.hero.subtitle':
      'Consultoría cuantitativa, inteligencia empresarial y estrategia. Innovación y soluciones metodológicas para economía aplicada.',
    'home.about.title': 'Más',
    'home.about.body': 'Un poco más sobre mí, mi formación y cómo trabajo.',

    'home.essay.p1':
      'Econometría, estadística, inferencia, predicción, series temporales, computación, redes neuronales, algebra matricial…Puede que no sea suficiente para explicar las relaciones causales entre todos los fenómenos que observamos, pero desde luego son técnicas necesarias para informar sobre ellos.',
    'home.essay.p2':
      'Y luego está la realidad de la vida, con sus trayectorias impredecibles, con su devenir aleatorio puro encerrado en el término ε, el error, el choque aleatorio, el orden lejos del equilibrio, el caos creador y fecundo…',
 
    'specialization.title': 'Especialización',
    'specialization.education.title': 'Formación',
    'specialization.education.item1.title': 'Máster Oficial en Investigación en Economía — UNED',
    'specialization.education.item1.body':
      'Formación orientada a la investigación aplicada en economía, con énfasis en métodos cuantitativos y diseño de estudios empíricos.',
    'specialization.education.item2.title': 'Máster Oficial en Inteligencia de Negocios — UNIR',
    'specialization.education.item2.body':
      'Análisis de datos aplicado a la toma de decisiones empresariales.',
    'specialization.education.item3.title': 'Grado en Ciencias Empresariales — UPV',
    'specialization.education.item3.body':
      'Formación de base en economía y gestión empresarial.',
    'specialization.education.item4.title': 'Consultor Funcional SAP — Homologación SAP SE',
    'specialization.education.item4.body':
      'Especialización en procesos de negocio e integración de sistemas ERP.',
 
    'specialization.lines.title': 'Líneas de Trabajo',
    // Nombres de las 6 líneas (workLines.ts) — faltaban, causaban texto
    // vacío junto a los iconos.
    'specialization.lines.ml.name': 'Machine Learning',
    'specialization.lines.predictive.name': 'Modelos predictivos',
    'specialization.lines.econometrics.name': 'Estadística aplicada y econometría',
    'specialization.lines.abm.name': 'Agent-Based Models',
    'specialization.lines.eda.name': 'EDA / ETL / Pipelines',
    'specialization.lines.trading.name': 'Trading algorítmico',
    'specialization.lines.item1.title': 'Modelización Macroeconómica y Series Temporales',
    'specialization.lines.item1.body':
      'Modelos ARIMA, VAR y cointegración aplicados a la predicción y análisis de coyuntura económica.',
    'specialization.lines.item2.title': 'Microeconometría Avanzada y Causal Inference',
    'specialization.lines.item2.body':
      'Evaluación de políticas públicas mediante modelos logit/probit, datos de panel y técnicas de diferencias en diferencias.',
    'specialization.lines.item3.title': 'Ciencia de Datos Funcional y Business Intelligence',
    'specialization.lines.item3.body':
      'Devolución de pipelines ETL automatizados en Python/R, modelado de datos en estrella y dashboards ejecutivos.',
 
    'specialization.lines.images.title': 'Evidencia Visual de Proceso Técnico',
    // Captions que faltaban (workImages.ts las pide, no existían) — BORRADOR, revisar texto.
    'specialization.lines.images.curvasTransicion.caption': 'Curvas de transición del modelo de convergencia',
    'specialization.lines.images.mapaClubes.caption': 'Mapa animado de clubes de convergencia',
    'specialization.lines.images.mlCluster.caption': 'Segmentación mediante clustering',
    'specialization.lines.images.mlDecisionTree.caption': 'Árbol de decisión aplicado a clasificación',
    'specialization.lines.images.prediccionTuristica.caption': 'Predicción de variables macroeconómicas',
    'specialization.lines.images.prediccionMacro.caption': 'Modelo de predicción macroeconómica',
    'specialization.lines.images.cointegracionVecm.caption': 'Modelo de cointegración (VECM)',
    'specialization.lines.images.comparativaPredictiva.caption': 'Comparativa de modelos predictivos',
    'specialization.lines.images.ljungboxHoltwinters.caption': 'Contraste Ljung-Box y modelo Holt-Winters',
    'specialization.lines.images.juegoBayesiano.caption': 'Simulación de juego bayesiano',
    'specialization.lines.images.abmSimulacion.caption': 'Simulación basada en agentes (ABM)',
    'specialization.lines.images.sqlBeauty.caption': 'Consulta SQL de ejemplo',
    'specialization.lines.images.rStudio.caption':
      'Entorno RStudio: scripts de limpieza y preparación de datos microeconómicos',
    'specialization.lines.images.powerBi.caption':
      'Módulo de expresiones DAX avanzadas y funciones de agregación',
    'specialization.lines.images.modeloEstrella.caption': 'Modelo de datos en estrella en Power BI',
    'specialization.lines.images.botDevelopment.caption': 'Automatización de bots de trading',
    'specialization.lines.images.botMt5.caption':
      'Modelos de probabilidad condicional aplicados a Forex',
    'specialization.lines.images.lassoCv.caption':
      'Selección de características mediante regularización Lasso',
 
    'specialization.tech.title': 'Tecnologías',
    'specialization.tech.body': 'Contenido pendiente (Fase 3).',
 
    'specialization.tech.items.python.name': 'Python',
    'specialization.tech.items.r.name': 'R',
    'specialization.tech.items.sqlserver.name': 'SQL Server',
    'specialization.tech.items.powerbi.name': 'Power BI',
    'specialization.tech.items.excel.name': 'Excel',
    'specialization.tech.items.github.name': 'Git / GitHub',
    'specialization.tech.items.sap.name': 'SAP S/4HANA',
    'specialization.tech.items.genai.name': 'IA Generativa (LLMs)',
 
    'projects.title': 'Proyectos',
    'projects.intro': 'A continuación se muestran fragmentos de trabajos realizados en ámbitos académicos y de consultoría:',

    // Claves por proyecto — namespace 'projects.items.{id}.*', {id}
    // coincide con el id en src/data/projects.ts. Sustituye a las
    // antiguas 'projects.featured.*' (borradas, ya no se usan).
    // 'projects.items.simulador-abm.eyebrow': 'Proyecto destacado',
    'projects.items.simulador-abm.title': 'Simulador Basado en Agentes',
    'projects.items.simulador-abm.body':
      'Prototipo funcional de un modelo basado en agentes para estudiar la emergencia de patrones reconocibles (Wyckoff) en los mercados financieros. ADVERTENCIA: este es uno de los proyectos más ambiciosos del portafolio que sigue en desarrollo. La primera simulación tras un periodo inactivo puede demorarse unos segundos debido al arranque en Render (efecto cold start), pero una vez cargado funciona con fluidez.',
    'projects.items.simulador-abm.cta': 'Ver simulador en vivo →',
    // Proyecto trading algoritmico
    'projects.items.trading-cuantitativo.title': 'Análisis cuantitativo y trading algorítmico',
   'projects.items.trading-cuantitativo.body': 'Desarrollo de estrategias de análisis y operativa en mercados financieros (CFD sobre Forex), aplicando una combinación de fuentes de datos, aprendizaje automático y probabilidades condicionadas. Cuenta auditada en DarwinexZero (ticker JTBB).',
   'projects.items.trading-cuantitativo.cta': 'Ver track record', // o el texto que uses en el resto de botones
      
      // proyecto clubes
    'projects.items.convergencia-causalidad.title':
      'Convergencia de la renta per cápita y causalidad de las políticas económicas',
    'projects.items.convergencia-causalidad.body':
      'Análisis de la convergencia de la renta per cápita en países globales mediante un enfoque en dos capas: identificación de clubes (Phillips&Sul) y evaluación causal con modelo GMM (Arellano-Bond). Resultados: cuatro dinámicas diferenciadas y evidencia sobre políticas económicas efectivas según contexto.',
        'projects.items.inteligencia-negocio.title': 'Inteligencia de negocio basada en análisis avanzado de datos comerciales',
    // proyecto Altadis
      'projects.items.inteligencia-negocio.body': 'Consultoría para Altadis enfocada en transformar datos comerciales en decisiones estratégicas. Metodología CRISP-DM con análisis geográfico, clustering, series temporales y dashboard interactivo. Resultados: factores clave de ventas como turismo, estacionalidad y localización geográfica.',
    'contact.title': 'Contacto',
    'contact.intro': '¿Tienes un problema de datos complejo, una pregunta de investigación o un proyecto en mente? Hablemos.',
    // proyecto Tactio
      'projects.items.demandas-espanolas.title': 'Estudio sobre la situación de las PYMES españolas',
    'projects.items.demandas-espanolas.body': 'Investigación para la consultora TACTIO en base al procesamiento de encuestas a PYMES españolas y análisis de las tendencias actuales.',
    'more.title': 'Más sobre mí',
    'more.name': 'Francisco Vicente Lasa',
    'more.body': 'Contenido provisional sobre mí.',
    // Columna técnica/cuantitativa de la página "Más" — movido desde
    // more.astro (estaba hardcodeado, no pasaba por t()).
    'more.tecnico.p1':
      'Mi trayectoria profesional se construye en la intersección entre la economía aplicada, la investigación, la analítica de datos y el desarrollo de soluciones técnicas orientadas a la toma de decisiones.',
    'more.tecnico.p2':
      'Parte de un interés temprano por comprender los determinantes del desarrollo económico y los procesos de creación de valor, no solo desde una perspectiva teórica, sino también desde la praxis y el contacto con realidades concretas, desde entornos rurales agrarios, pasando por los ecosistemas de innovación y evolucionando hacia un enfoque cada vez más cuantitativo, sistemático y reproducible del análisis económico.',
    'more.tecnico.p3':
      'Esta evolución responde a la constatación de que los grandes problemas económicos, como la persistencia de la pobreza y las divergencias en crecimiento entre países, no pueden abordarse únicamente desde posiciones dogmáticas, sino que requieren herramientas capaces de capturar dinámicas complejas, heterogeneidades y relaciones no lineales. En este contexto, la estadística, la econometría y la computación no son fines en sí mismos, sino instrumentos para formalizar preguntas, contrastar hipótesis y generar evidencia útil.',
    'more.tecnico.p4':
      'En un contexto donde la complejidad y la incertidumbre son ineludibles y crecientes, el objetivo no es tanto alcanzar verdades definitivas sino construir marcos analíticos y aportes concretos que permitan entender mejor los fenómenos económicos y orientar decisiones informadas.',
    'more.tecnico.p5':
      'En última instancia, la inquietud se articula en torno a la pregunta de qué mecanismos económicos parecen funcionar y cuáles no, en qué contextos y bajo qué condiciones. A partir de ahí, el desarrollo técnico y el análisis cuantitativo son medios necesarios, aunque quizá no suficientes, para aproximarse a esa respuesta.',
    // Columna reflexiva/vocacional de la página "Más" — ídem.
    'more.reflexivo.p1':
      'Para muchos de nosotros, la vocación no brota sin más, se descubre haciendo, y en ese camino, hay etapas.',
    'more.reflexivo.p2':
      'A veces, más que una carrera profesional, recorremos un viaje de búsqueda y conocimiento en el que no sólo se trata de encontrar respuestas, sino de hacerse las preguntas correctas, como buenos investigadores.',
    'more.reflexivo.p3':
      'Descartar las quimeras, hacerse compatible con la realidad y no por eso dejar de maravillarse ante lo nuevo por descubrir.',
    'more.reflexivo.p4':
      'Y es que, más que dominar una técnica u otra, el saber parece nacer de la curiosidad insaciable; más que acumular medallas o un repertorio tecnocientífico de fórmulas y códigos, es no dejar de andar, mirando y mirando.',
    // proyecto trading-bot
      'projects.items.trading-bot.title': 'Modelización predictiva del EURUSD y machine learning',
    'projects.items.trading-bot.body': 'Aproximación al trading algorítmico con Python mediante métodos estadísticos y de aprendizaje automático.',
    // proyecto cointegracion
        'projects.items.arima-vs-vecm.title': 'Predicción ARIMA vs. Cointegración VECM',
    'projects.items.arima-vs-vecm.body': 'Comparativa entre modelos autoregresivos de predicción en economía sobre series de PIB y modelos de corrección de errores con diferentes especificaciones y tratamientos del shock COVID-19.',
    // proyecto turismo
        'projects.items.llegadas-turisticas.title': 'Análisis del ciclo de llegadas turísticas a España',
    'projects.items.llegadas-turisticas.body': 'Estudio sobre ciclo del mercado turístico español y estimaciones predictivas con diferentes técnicas, documento de trabajo en Quarto.',
  },
  en: {
    'nav.home': 'Home',
    'nav.specialization': 'Specialization',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
 
    'home.hero.title': 'Economic Research & Data Analysis',
    'home.hero.subtitle':
      'Quantitative consulting, business intelligence, and strategy. Innovation and methodological solutions for applied economics.',
    'home.about.title': 'More',
    'home.about.body': 'A bit more about me, my background, and how I work.',

    // BORRADOR — pendiente de traducción real, no es literal del ES.
    'home.essay.p1':
      'Econometrics, statistics, inference, forecasting, time series, computation, neural networks, matrix algebra… That may not be enough to explain the causal relationships behind everything we observe, but it is certainly necessary to inform us about them.',
    'home.essay.p2':
      'And then there is the reality of life, with its unpredictable paths, its pure randomness locked inside the term ε, the error, the random shock, the order far from equilibrium, the creative and fertile chaos…',
 
    'specialization.title': 'Specialization',
    'specialization.education.title': 'Education',
    'specialization.education.item1.title': 'Official Master’s Degree in Economic Research — UNED',
    'specialization.education.item1.body':
      'Research-oriented training in applied economics, emphasizing quantitative methods and empirical study design.',
    'specialization.education.item2.title': 'Official Master’s Degree in Business Intelligence — UNIR',
    'specialization.education.item2.body':
      'Data analysis applied to corporate decision-making.',
    'specialization.education.item3.title': 'Bachelor’s Degree in Business Studies — UPV',
    'specialization.education.item3.body':
      'Foundational training in economics and business management.',
    'specialization.education.item4.title': 'SAP Functional Consultant — SAP SE Certification',
    'specialization.education.item4.body':
      'Specialization in business processes and ERP system integration.',
 
    'specialization.lines.title': 'Lines of Work',
    'specialization.lines.ml.name': 'Machine Learning',
    'specialization.lines.predictive.name': 'Predictive models',
    'specialization.lines.econometrics.name': 'Applied statistics & econometrics',
    'specialization.lines.abm.name': 'Agent-Based Models',
    'specialization.lines.eda.name': 'EDA / ETL / Pipelines',
    'specialization.lines.trading.name': 'Algorithmic trading',
    'specialization.lines.item1.title': 'Macroeconomic Modeling & Time Series',
    'specialization.lines.item1.body':
      'ARIMA, VAR, and cointegration models applied to forecasting and economic trend analysis.',
    'specialization.lines.item2.title': 'Advanced Microeconometrics & Causal Inference',
    'specialization.lines.item2.body':
      'Public policy evaluation using logit/probit models, panel data, and difference-in-differences techniques.',
    'specialization.lines.item3.title': 'Functional Data Science & Business Intelligence',
    'specialization.lines.item3.body':
      'Development of automated ETL pipelines in Python/R, star schema data modeling, and executive dashboards.',
 
    'specialization.lines.images.title': 'Visual Evidence of Technical Process',
    'specialization.lines.images.curvasTransicion.caption': 'Transition curves of the convergence model',
    'specialization.lines.images.mapaClubes.caption': 'Animated map of convergence clubs',
    'specialization.lines.images.mlCluster.caption': 'Clustering-based segmentation',
    'specialization.lines.images.mlDecisionTree.caption': 'Decision tree applied to classification',
    'specialization.lines.images.prediccionTuristica.caption': 'Macroeconomic variable forecasting',
    'specialization.lines.images.prediccionMacro.caption': 'Macroeconomic forecasting model',
    'specialization.lines.images.cointegracionVecm.caption': 'Cointegration model (VECM)',
    'specialization.lines.images.comparativaPredictiva.caption': 'Comparison of predictive models',
    'specialization.lines.images.ljungboxHoltwinters.caption': 'Ljung-Box test and Holt-Winters model',
    'specialization.lines.images.juegoBayesiano.caption': 'Bayesian game simulation',
    'specialization.lines.images.abmSimulacion.caption': 'Agent-based simulation (ABM)',
    'specialization.lines.images.sqlBeauty.caption': 'Sample SQL query',
    'specialization.lines.images.rStudio.caption':
      'RStudio environment: microeconomic data cleaning and wrangling scripts',
    'specialization.lines.images.powerBi.caption':
      'Advanced DAX expressions and aggregate functions',
    'specialization.lines.images.modeloEstrella.caption': 'Star schema data model in Power BI',
    'specialization.lines.images.botDevelopment.caption': 'Trading bot automation',
    'specialization.lines.images.botMt5.caption':
      'Conditional probability models applied to Forex',
    'specialization.lines.images.lassoCv.caption':
      'Feature selection with Lasso regularization',
 
    'specialization.tech.title': 'Technologies',
    'specialization.tech.body': 'Content pending (Phase 3).',
 
    'specialization.tech.items.python.name': 'Python',
    'specialization.tech.items.r.name': 'R',
    'specialization.tech.items.sqlserver.name': 'SQL Server',
    'specialization.tech.items.powerbi.name': 'Power BI',
    'specialization.tech.items.excel.name': 'Excel',
    'specialization.tech.items.github.name': 'Git / GitHub',
    'specialization.tech.items.sap.name': 'SAP S/4HANA',
    'specialization.tech.items.genai.name': 'Generative AI (LLMs)',
 
    'projects.title': 'Projects',
    'projects.intro': 'Below are excerpts of work carried out in academic and consulting settings:',

    // 'projects.items.simulador-abm.eyebrow': 'Featured project',
    'projects.items.simulador-abm.title': 'Agent-based simulator',
    'projects.items.simulador-abm.body': 'Functional prototype of an agent-based model to study emerging recognizable patterns (Wyckoff) in financial markets.\nWARNING: this is one of the most ambitious projects in the portfolio and is still under development. The first simulation after an idle period may take a few seconds due to Render\'s cold start, but once loaded it runs smoothly.',
    'projects.items.simulador-abm.cta': 'View live simulator →',
    // Proyecto trading-algoritmico
    'projects.items.trading-cuantitativo.title': 'Quantitative analysis and algorithmic trading',
    'projects.items.trading-cuantitativo.body': 'Development of analysis strategies and live trading in financial markets (CFDs on Forex), combining multiple data sources, machine learning, and conditional probability. Audited track record on DarwinexZero (ticker JTBB).',
    'projects.items.trading-cuantitativo.cta': 'View track record',
    // Proyecto Clubes
    'projects.items.convergencia-causalidad.title': 'Convergence of per capita income and causality of economic policies',
    'projects.items.convergencia-causalidad.body': 'Analysis of per capita income convergence in global countries using a two-layer approach: club identification (Phillips & Sul) and causal evaluation with GMM model (Arellano-Bond). Results: four differentiated dynamics and evidence on effective economic policies according to context.',
    // proyecto Altadis
    'projects.items.inteligencia-negocio.title': 'Business intelligence based on advanced commercial data analysis',
    'projects.items.inteligencia-negocio.body': 'Consulting for Altadis focused on transforming commercial data into strategic decisions. CRISP-DM methodology with geographic analysis, clustering, time series, and interactive dashboard. Results: key sales factors such as tourism, seasonality, and geographic location.',
    // proyecto Tactio
    'projects.items.demandas-espanolas.title': 'Study on Spanish demands and concerns',
    'projects.items.demandas-espanolas.body': 'Research for the consultancy TACTIO based on processing surveys of Spanish SMEs and analysis of current trends.',
    // proyecto trading-bot
    'projects.items.trading-bot.title': 'Predictive modeling of EURUSD and machine learning',
    'projects.items.trading-bot.body': 'Approach to algorithmic trading with Python using statistical and machine learning methods.',
    // proyecto cointegracion
        'projects.items.arima-vs-vecm.title': 'ARIMA vs. VECM Cointegration forecasting',
    'projects.items.arima-vs-vecm.body': 'Comparison between autoregressive forecasting models in economics on GDP series and error correction models with different specifications and treatment of the COVID-19 shock.',
    // proyecto turismo
        'projects.items.llegadas-turisticas.title': 'Analysis of the tourism arrivals cycle in Spain',
    'projects.items.llegadas-turisticas.body': 'Study on the Spanish tourism market cycle and predictive estimates with different techniques, working document in Quarto.',
    'contact.title': 'Contact',
    'contact.intro': 'Got a complex data problem, a research question, or a project in mind? Let\'s talk.',
 
    'more.title': 'More about me',
    'more.name': 'Francisco Vicente Lasa',
    'more.body': 'Provisional content about me.',
    // Technical/quantitative column of the "More" page.
    'more.tecnico.p1':
      'My professional path sits at the intersection of applied economics, research, data analytics, and the development of technical solutions aimed at decision-making.',
    'more.tecnico.p2':
      'It stems from an early interest in understanding the determinants of economic development and the processes behind value creation — not only from a theoretical standpoint, but also through direct contact with concrete realities, from rural agrarian settings to innovation ecosystems, evolving toward an increasingly quantitative, systematic, and reproducible approach to economic analysis.',
    'more.tecnico.p3':
      'This evolution follows from the realization that major economic problems, such as persistent poverty and divergent growth across countries, cannot be addressed from dogmatic positions alone; they require tools capable of capturing complex dynamics, heterogeneity, and non-linear relationships. In this context, statistics, econometrics, and computation are not ends in themselves, but instruments to formalize questions, test hypotheses, and generate useful evidence.',
    'more.tecnico.p4':
      'In a setting where complexity and uncertainty are unavoidable and growing, the goal is not so much to reach definitive truths as to build analytical frameworks and concrete contributions that help us better understand economic phenomena and inform decisions.',
    'more.tecnico.p5':
      'Ultimately, the underlying question is which economic mechanisms seem to work and which do not, in what contexts, and under what conditions. From there, technical development and quantitative analysis are necessary — if perhaps not sufficient — means of approaching that answer.',
    // Reflective/vocational column of the "More" page.
    'more.reflexivo.p1':
      'For many of us, vocation does not simply appear; it is discovered by doing, and along that path there are stages.',
    'more.reflexivo.p2':
      'Sometimes, more than a career, we walk a journey of search and knowledge in which the point is not only to find answers, but to ask the right questions, like good researchers do.',
    'more.reflexivo.p3':
      'Setting aside illusions, making peace with reality, and still not losing the capacity to marvel at what is left to discover.',
    'more.reflexivo.p4':
      'More than mastering one technique or another, knowledge seems to be born of insatiable curiosity; more than collecting accolades or a technoscientific repertoire of formulas and code, it is about never stopping — looking, and looking again.',
  },
 };
