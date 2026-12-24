import rss from "@astrojs/rss";
import { getPublishedArticles } from "@/utils/functions";
export async function GET(context) {
  const posts = await getPublishedArticles();
  return rss({
    title: "Portfolio de San Roman Matias",
    description:
      "Artículos sobre desarrollo de software, proyectos personales y tecnologías que exploro y utilizo a lo largo de mi experiencia profesional.",
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: `/articles/article/${post.slug}`,
    })),
  });
}
