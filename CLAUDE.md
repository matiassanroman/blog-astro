# CLAUDE.md

Portfolio y blog personal de Matias San Roman (Data Engineer & Backend Developer).
Publicado en https://matias-sanroman.vercel.app (Vercel despliega solo al subir `master`).

## Cómo responder

- **Respuestas cortas.** Explicá lo necesario, sin extenderte: pocas viñetas, sin repetir lo que ya se dijo.
- Español rioplatense en el chat; en el sitio, tono neutro ("puedes", no "podés").

## Reglas de trabajo

- **No cambies textos del sitio sin mostrar antes la versión propuesta** y esperar el ok.
- Cambios en una rama nueva (`mejoras/<tema>`), de a poco y con commits separados por tema.
- Antes de commitear: `npm run build` sin errores y revisar escritorio (1440px) y móvil (375px).
- Mergear a `master` y subir solo cuando el usuario lo pide (eso publica el sitio).
- No publicar el teléfono ni datos personales del CV. `MEJORAS.md` no se commitea.
- Archivos con CRLF: respetarlo al editar.

## Stack y estructura

Astro 5 + Tailwind 3 (typography) + MDX, sitemap, RSS y `@vercel/analytics`. Sin tests.
Comandos: `npm run dev`, `npm run build`, `npm run preview`.

- `src/utils/data/`: contenido editable: `experience.ts` (del CV en `public/files`), `project.ts`
  (tarjetas de proyectos y su portada), `site.ts` (nombre y descripción para buscadores).
- `src/content/articulo/`: artículos (`.md` o `.mdx`); schema en `src/content/config.ts`.
- `src/utils/functions.ts`: `getPublishedArticles()` (usar siempre en lugar de `getCollection`,
  excluye borradores en producción), `readingTime`, `tagSlug`.
- `src/components/article/`: `ProjectFact` (ficha), `Figure`, `Video`, `Callout`, `TableOfContents`.
- `src/components/content/ContentItem.astro`: página de artículo (encabezado, ficha, índice, seguir leyendo).
- `src/components/BaseHead.astro`: metadatos, OG (`public/og-default.png`, 1200×630).
- Multimedia de artículos en `public/articles/<slug>/`: WebP para capturas, SVG para diagramas,
  MP4/WebM cortos sin sonido para videos.

## Artículos

Solo en español. Objetivo: venderse mostrando lo que hace, sabe y puede aportar. Que un reclutador
entienda lo esencial en 30 segundos y un desarrollador encuentre el detalle técnico.

Frontmatter:

```yaml
title: "Nombre: qué es en una frase"
description: "Resumen de 1–2 líneas (tarjetas, buscadores, redes)"
pubDate: "AAAA-MM-DD"
tags: ["..."]
kind: "proyecto"        # o "tecnico"
draft: true             # se ve en dev, no se publica; quitar al aprobar
ficha:                  # solo proyectos
  problema: "..."
  solucion: "..."       # se muestra como "Qué hice"
  stack: ["..."]
  resultado: "..."      # con cifras reales
  codigo: "https://github.com/..."
  demo: "https://..."
```

### Plantilla de proyecto (`kind: "proyecto"`, archivo `.mdx`)

1. Ficha (sale del frontmatter).
2. `## El problema`: contexto, cómo se hacía antes y por qué valía la pena resolverlo.
3. `## Cómo se ve`: capturas (`<Figure framed>`) o clip (`<Video>`), con epígrafe.
4. `## Cómo funciona`: diagrama SVG propio + pasos numerados que coincidan con el diagrama.
5. `## Decisiones técnicas`: qué se eligió, por qué y qué se descartó.
6. `## Dificultades`: 1–3 problemas reales (`###` cada uno) con fragmentos de código cortos.
7. `## Resultado`: cifras reales + `<Callout type="aprendizaje">` con lo aprendido.
8. `## Próximos pasos`.

### Plantilla técnica (`kind: "tecnico"`)

1. `## En resumen`: qué se entiende al terminar (3 puntos).
2. `## El problema` que resuelve la tecnología.
3. Conceptos con diagramas SVG.
4. Ejemplo práctico con código.
5. `## En la práctica`: cómo lo usa en su trabajo (conecta teoría con experiencia real).
6. `## Conclusión` y `## Referencias`.

### Cómo se arma uno

- Si hay repo, leerlo y redactar el borrador; el usuario completa motivación, cifras y lecciones.
  Si no hay repo, redactar a partir de los datos que pase.
- No inventar datos ni motivos: marcar lo que falta como `**[Completar: ...]**` y preguntar.
- Diagramas: SVG con los colores del sitio (gray-900 `#111827`, blue-700 `#1d4ed8`, blue-50 `#eff6ff`),
  con versión vertical para móvil (`<Figure srcMobile>`), un solo flujo y un solo final.
- Capturas con datos personales (importes, comercios, nombres): anonimizar o usar datos ficticios.
- Títulos con `##` y `###` (el índice usa esos niveles). Alt descriptivo en cada imagen.
- Ejemplo completo: `src/content/articulo/smart-expenses.mdx`.
