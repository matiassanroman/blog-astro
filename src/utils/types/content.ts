import type { ProjectCover } from "@/utils/data/project";

export interface ContentItem {
  title: string;
  description: string;
  pubDate?: Date;
  tags: string[];
  href?: string;
  articleHref: string;
  cover?: ProjectCover;
}
