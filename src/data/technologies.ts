// Datos de Tecnologías (Especialización).
// Solo referencia logo + clave de traducción — el texto vive en src/i18n/ui.ts.
// Las 8 tecnologías están cerradas en 01-spec §5.3 (no reordenar sin motivo).
// Sin nombre visible en el SVG: el nombre real es el logo de marca (SQL Server,
// Power BI...); "IA generativa" no tiene logo real, usa icono genérico.

export const technologies = [
  { logo: '/logos/python.svg', nameKey: 'specialization.tech.items.python.name' },
  { logo: '/logos/r-lang.svg', nameKey: 'specialization.tech.items.r.name' },
  { logo: '/logos/sqlserver.svg', nameKey: 'specialization.tech.items.sqlserver.name' },
  { logo: '/logos/microsoft_powerbi-icon.svg', nameKey: 'specialization.tech.items.powerbi.name' },
  { logo: '/logos/excel.svg', nameKey: 'specialization.tech.items.excel.name' },
  { logo: '/logos/github.svg', nameKey: 'specialization.tech.items.github.name' },
  { logo: '/logos/sap.svg', nameKey: 'specialization.tech.items.sap.name' },
  { logo: '/logos/icon-genai.svg', nameKey: 'specialization.tech.items.genai.name' },
] as const;
