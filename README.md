# Portafolio — Fran Vila

Sitio construido con [Astro](https://astro.build), con soporte bilingüe (ES por
defecto en `/`, EN en `/en/`) y un sistema de tokens de diseño centralizado en
`src/styles/tokens.css`.

> Estado actual: **Fase 1 — esqueleto técnico**. Estructura y arquitectura
> validadas; el contenido real (textos, proyectos, identidad visual) se añade
> en fases siguientes según `spec.md`.

## Estructura

```
src/
  components/   Navbar, Footer (reutilizables, consumen los tokens)
  layouts/      BaseLayout.astro — envuelve todas las páginas
  i18n/         ui.ts (diccionario ES/EN) y utils.ts (helpers de traducción)
  pages/        páginas en español (raíz) + pages/en/ (inglés)
  styles/       tokens.css (variables de diseño) + global.css
```

## Cómo cambiar el diseño en todo el sitio

Edita únicamente `src/styles/tokens.css`. Todos los componentes y páginas
consumen esas variables (`var(--color-accent)`, `var(--fs-lg)`, etc.), así que
un cambio ahí se propaga a todo el sitio sin tocar archivo por archivo.

## Comandos

| Comando           | Acción                                |
| ------------------ | -------------------------------------- |
| `npm install`      | Instala dependencias                   |
| `npm run dev`       | Servidor local en `localhost:4321`     |
| `npm run build`     | Genera el sitio estático en `./dist/`  |
| `npm run preview`   | Previsualiza el build de producción    |

## Despliegue a GitHub Pages

El repo incluye `.github/workflows/deploy.yml`, que construye y publica
automáticamente en cada push a `main`.

Pasos para activarlo (una sola vez):

1. Crea el repositorio en GitHub con el nombre exacto `franvilasa.github.io`.
2. Sube este proyecto (`git init`, `git add .`, `git commit`, `git remote add origin ...`, `git push -u origin main`).
3. En GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. Tras el primer push, el sitio quedará publicado en `https://franvilasa.github.io`.

Si más adelante se añade un dominio propio, solo hay que actualizar el campo
`site` en `astro.config.mjs` y configurar el DNS — no hace falta tocar nada
más del sitio.
