// Datos de Formación (Especialización).
// Solo referencia logo + claves de traducción — el texto vive en src/i18n/ui.ts.
// Orden = jerarquía de relevancia decidida en 01-spec §5.1 (no reordenar sin motivo).

export const education = [
  {
    logo: '/logos/uned.jpg',
    titleKey: 'specialization.education.item1.title',
    bodyKey: 'specialization.education.item1.body',
  },
  {
    logo: '/logos/unir.svg',
    titleKey: 'specialization.education.item2.title',
    bodyKey: 'specialization.education.item2.body',
  },
  {
    logo: '/logos/ehu.svg',
    titleKey: 'specialization.education.item3.title',
    bodyKey: 'specialization.education.item3.body',
  },
  {
    logo: '/logos/sap.svg',
    titleKey: 'specialization.education.item4.title',
    bodyKey: 'specialization.education.item4.body',
  },
] as const;
