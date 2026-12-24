import { getCollection, type CollectionEntry } from "astro:content";
import type { ContentItem } from "@/utils/types/content";

// Artículos publicados, del más nuevo al más viejo. Los borradores solo se ven
// en desarrollo (npm run dev).
export async function getPublishedArticles() {
  return (
    await getCollection("articulo", ({ data }) => import.meta.env.DEV || !data.draft)
  ).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getAllTags() {
  const posts = await getPublishedArticles();
  return Array.from(
    new Set(
      posts
        .map((post) => post.data.tags)
        .flat()
        .sort()
    )
  );
}

// Convierte una etiqueta en un segmento de URL seguro: "GitHub Actions" -> "github-actions"
export const tagSlug = (tag: string) =>
  tag
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export async function getCollectionForTag(tag: string) {
  return (await getPublishedArticles()).filter(({ data }) =>
    data.tags.some((tagItem) => tagSlug(tagItem) === tagSlug(tag))
  );
}

export const getDescription = (content: string, length = 100) => {
  // Elimina etiquetas HTML (si las hay) y corta el contenido
  return (
    content
      .replace(/<[^>]*>/g, "") // Eliminar etiquetas HTML
      .replace(/[#*_>`-]/g, "") // eliminar caracteres de markdown básicos
      .replace(/\[(.*?)\]\(.*?\)/g, "$1") // eliminar links manteniendo el texto
      .trim()
      .slice(0, length) + "..."
  );
};

// Datos de un artículo para mostrarlo en una tarjeta
// Minutos de lectura estimados (~200 palabras por minuto), sin contar código
export const readingTime = (body: string) => {
  const text = body.replace(/```[\s\S]*?```/g, " ").replace(/<[^>]+>/g, " ");
  const words = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return Math.max(1, Math.round(words / 200));
};

export const articleToContentItem = (
  article: CollectionEntry<"articulo">
): ContentItem => ({
  title: article.data.title,
  pubDate: article.data.pubDate,
  description: article.data.description ?? getDescription(article.body),
  tags: article.data.tags,
  articleHref: article.slug,
  readingTime: readingTime(article.body),
  kind: article.data.kind,
});
