// Estructura de un "grupo" de proyecto antiguo:
// puede tener varias imágenes (imagenes[]) pero un solo texto compartido
export interface ProyectoAntiguo {
  id: string; // identificador interno, no se muestra en pantalla
  imagenes: string[]; // nombres de archivo dentro de public/images/legacy/
  texto: {
    es: string;
    en: string;
  };
}

export const legacyProjects: ProyectoAntiguo[] = [
  {
    id: "kowork",
    imagenes: ["legado5_Kowork_2.jpg", "legado8_proyectos.jpeg", "legado12_Kowork_1.jpg"],
    texto: {
      es: "Fue el primer espacio de trabajo colaborativo de la Araucanía (Chile). Tuve la oportunidad de liderarlo e impulsar con fuerza el ecosistema emprendedor regional.",
      en: "The first collaborative workspace in La Araucanía (Chile). I had the opportunity to lead it and strongly boost the regional entrepreneurial ecosystem.",
    },
  },
  {
    id: "sumak",
    imagenes: ["legado3_entrevista.PNG", "legado6_sumak_presentacion.PNG", "legado7_MailingSumak3.jpg"],
    texto: {
      es: "Un proyecto que buscaba ser una herramienta para agentes de emprendimiento: mapear ecosistemas, catálogo de fondos concursables, calendario de convocatorias y generación de redes. ¡Qué hubiera sido este proyecto hoy con IA!",
      en: "A project aiming to be a tool for entrepreneurship agents: mapping ecosystems, a catalog of grant calls, a calendar of opportunities, and network building. Imagine this project today with AI!",
    },
  },
  {
    id: "likanray",
    imagenes: ["legado1_likanray_ mapuche.jpg"],
    texto: {
      es: "Junto con la Asociación Mapuche Ziwilwe y la Fundación Fudear, desarrollamos un proyecto de 2 años para impulsar la economía rural en las comunidades indígenas de Likanray.",
      en: "Together with the Ziwilwe Mapuche Association and Fudear Foundation, we ran a 2-year project to boost the rural economy in the indigenous communities of Likanray.",
    },
  },
  {
    id: "camina-marka",
    imagenes: ["legado2_Camina_Marka_turismo.jpg"],
    texto: {
      es: "Varios trabajos a lo largo de casi tres años, primero con Bidasoa Activa y después por cuenta propia, con las comunidades aymara de Camiña. Fue emblemático por la llegada de los primeros turistas a la comuna.",
      en: "Several projects over almost three years, first with Bidasoa Activa and later independently, with the Aymara communities of Camiña. Notable for bringing the first tourists to the area.",
    },
  },
  {
    id: "formaciones-talleres",
    imagenes: ["legado4_flyer-charla_ blockchain.png", "legado10_Taller_ Emprendimiento_ UCT.jpg"],
    texto: {
      es: "Por su carácter descentralizado, difundimos la tecnología y los fundamentos de las criptomonedas, junto con otras formaciones y talleres de innovación y emprendimiento.",
      en: "Given its decentralized nature, we spread awareness of cryptocurrency technology and fundamentals, along with other innovation and entrepreneurship workshops.",
    },
  },
  {
    id: "chilecowork",
    imagenes: ["legado9_chilecowork.png"],
    texto: {
      es: "Fundamos la Red Nacional de espacios colaborativos ChileCowork. Muchos de estos espacios todavía sobreviven, aportando al desarrollo económico local.",
      en: "We founded the ChileCowork national network of collaborative spaces. Many of them are still active, contributing to local economic development.",
    },
  },
  {
    id: "capitales-semilla",
    imagenes: ["legado11_semilla_toliv.PNG", "legado14_patio_de_recreo.jpg", "legado13_numik.png", "legado15_cerocuatro.png"],
    texto: {
      es: "Diseñamos y adjudicamos numerosos proyectos de emprendimiento para acceder a capital semilla, en concursos públicos y fondos privados. Ejempos: Toliv, Patio de Recreo, Numik, CeroCuatro, Tonalli...",
      en: "We designed and get numerous entrepreneurship projects to access seed capital, through public contests and private funds. Check: Toliv, Patio de Recreo, Numik, CeroCuatro, Tonalli... .",
    },
  },
];
