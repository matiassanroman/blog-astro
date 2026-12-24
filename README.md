# Matias San Roman · Portfolio y blog

Mi sitio personal: experiencia, proyectos y artículos sobre lo que construyo y aprendo como
Data Engineer & Backend Developer.

**https://matias-sanroman.vercel.app**

![Página de inicio del sitio](public/projects/portfolio-website.webp)

## Qué incluye

- **Experiencia** profesional con logros y tecnologías de cada puesto, y CV descargable en PDF.
- **Proyectos** personales con capturas, enlace al código y, cuando lo tienen, un artículo.
- **Artículos** de dos tipos: casos de proyectos propios (con ficha de problema, solución,
  stack y resultado) y artículos técnicos. Con índice, etiquetas, paginación y RSS.

## Tecnologías

- [Astro 5](https://astro.build): sitio estático, colecciones de contenido y MDX.
- TypeScript y Tailwind CSS (con `@tailwindcss/typography`).
- Sitemap y RSS generados en el build.
- Vercel: se publica automáticamente con cada push a `master`, con Vercel Web Analytics.

## Desarrollo

```sh
npm install
npm run dev       # http://localhost:4321 (muestra también los borradores)
npm run build     # genera el sitio en ./dist
npm run preview   # sirve el build localmente
```

## Estructura

```
src/
├── content/articulo/      # Artículos en Markdown o MDX (schema en content/config.ts)
├── components/
│   ├── article/           # Componentes para artículos: ficha, figura, video, notas, índice
│   └── ...                # Inicio, experiencia, tarjetas, navegación
├── layouts/
├── pages/                 # Inicio, experiencia, proyectos, artículos, etiquetas, 404 y RSS
└── utils/
    ├── data/              # Contenido editable: experiencia, proyectos, datos del sitio
    └── functions.ts       # getPublishedArticles(), tiempo de lectura, etiquetas
public/
├── articles/<slug>/       # Capturas (WebP), diagramas (SVG) y videos de cada artículo
├── projects/              # Portadas de los proyectos
└── files/                 # CV en PDF
```

## Agregar contenido

**Un artículo:** crear `src/content/articulo/<slug>.mdx`:

```md
---
title: "Nombre: qué es en una frase"
description: "Resumen de 1–2 líneas para tarjetas, buscadores y redes."
pubDate: "2026-01-31"
tags: ["Python", "GitHub Actions"]
kind: "proyecto"          # o "tecnico" (por defecto)
draft: true               # se ve en desarrollo, no se publica
ficha:                    # solo para proyectos
  problema: "..."
  solucion: "..."
  stack: ["..."]
  resultado: "..."
  codigo: "https://github.com/..."
---

import Figure from "@/components/article/Figure.astro";

<Figure src="/articles/<slug>/captura.webp" alt="..." caption="..." framed />
```

Se publica al quitar `draft: true` y subir a `master`. Ejemplo completo:
[`smart-expenses.mdx`](src/content/articulo/smart-expenses.mdx).

**Un proyecto:** agregarlo en `src/utils/data/project.ts`, con `articleHref` igual al slug de su
artículo. La tarjeta muestra "Ver artículo" solo si ese artículo está publicado. Las portadas van en
`public/projects/` (WebP, ~800 px de ancho para navegador o ~320 px para teléfono).
