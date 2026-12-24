import { defineCollection, z } from "astro:content";

const articulo = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    // Resumen para tarjetas, buscadores, redes y RSS
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    tags: z.string().array(),
    // "proyecto": caso de un proyecto propio; "tecnico": teoría o tecnología
    kind: z.enum(["proyecto", "tecnico"]).default("tecnico"),
    // Borrador: se ve en desarrollo, pero no se publica
    draft: z.boolean().default(false),
    // Imagen para compartir el artículo (si no hay, se usa la del sitio)
    cover: z.string().optional(),
    // Ficha que se muestra al inicio de los artículos de proyecto
    ficha: z
      .object({
        problema: z.string(),
        solucion: z.string(),
        stack: z.string().array(),
        resultado: z.string().optional(),
        codigo: z.string().url().optional(),
        demo: z.string().url().optional(),
      })
      .optional(),
  }),
});

export const collections = { articulo };
