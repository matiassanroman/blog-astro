// @ts-check
import { defineConfig } from 'astro/config';

import tailwind from '@astrojs/tailwind';

import sitemap from '@astrojs/sitemap';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: "https://matias-sanroman.vercel.app",
  redirects: {
    // Versión anterior (duplicada) del artículo de Spark
    "/articles/article/first-post":
      "/articles/article/por-que-nacio-apache-spark-y-como-procesa-datos-masivos",
  },
  integrations: [tailwind(), sitemap(), mdx()]
});