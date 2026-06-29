// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Sustituir por la URL definitiva cuando se confirme dominio propio o se mantenga el subdominio.
  site: 'https://franvilasa.github.io',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false, // es vive en "/", en vive en "/en/"
    },
  },
});
