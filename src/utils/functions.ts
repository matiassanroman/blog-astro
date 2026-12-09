import { getCollection } from "astro:content";

export async function getAllTags() {
  const posts = await getCollection("articulo");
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
  return (
    await getCollection("articulo", ({ data }) =>
      data.tags.some((tagItem) => tagSlug(tagItem) === tagSlug(tag))
    )
  ).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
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
