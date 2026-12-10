# Matias San Roman · Portfolio y blog

Mi sitio personal: experiencia, proyectos y artículos sobre desarrollo de software.

**https://matias-sanroman.vercel.app**

## Tecnologías

- [Astro](https://astro.build) con content collections para los artículos (Markdown)
- Tailwind CSS y `@tailwindcss/typography`
- Sitemap y RSS generados en el build
- Desplegado en Vercel

## Desarrollo

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # genera el sitio en ./dist
npm run preview   # sirve el build localmente
```

## Estructura

```
src/
├── content/articulo/   # Artículos en Markdown
├── components/         # Componentes (home, experiencia, cards, etc.)
├── layouts/
├── pages/              # Rutas: inicio, experiencia, proyectos, artículos, 404, RSS
└── utils/data/         # Datos del sitio: proyectos, experiencia, menú
public/
├── projects/           # Capturas de las portadas de proyectos
└── files/              # CV en PDF
```

## Agregar contenido

**Un artículo:** crear `src/content/articulo/<slug>.md` con este encabezado:

```md
---
title: "Título del artículo"
description: "Resumen corto que se ve en la card y al compartir."
pubDate: "2026-01-31"
tags: ["Spark", "BigData"]
---
```

Las imágenes del artículo van en `public/` y se usan con `![descripción](/ruta.png)`.

**Un proyecto:** agregarlo en `src/utils/data/project.ts`. Las capturas de la portada van en
`public/projects/` (en WebP, ~800 px de ancho para navegador o ~320 px para teléfono).
