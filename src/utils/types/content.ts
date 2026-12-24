import type { ProjectCover } from "@/utils/data/project";

export interface ContentItem {
  title: string;
  description: string;
  pubDate?: Date;
  // Minutos de lectura (solo artículos)
  readingTime?: number;
  // Tipo de artículo: proyecto o técnico (solo artículos)
  kind?: "proyecto" | "tecnico";
  tags: string[];
  href?: string;
  articleHref: string;
  cover?: ProjectCover;
}
