import "server-only";

import { newsFrontmatterSchema, type NewsEntry } from "@/lib/content/schemas";
import {
  getContentPath,
  readDirectoryFiles,
  readMdxDocument,
  sortByDateDesc,
} from "@/lib/content/utils";

const NEWS_DIRECTORY = getContentPath("news");

export async function getAllNews() {
  const files = await readDirectoryFiles(NEWS_DIRECTORY, ".mdx");
  const entries = await Promise.all(
    files.map(async (filename) => {
      const document = await readMdxDocument(
        NEWS_DIRECTORY,
        filename,
        newsFrontmatterSchema
      );

      if (!document) {
        return null;
      }

      const { slug, frontmatter, body } = document;

      const entry: NewsEntry = {
        slug,
        body,
        url: `/news/${slug}`,
        ...frontmatter,
      };

      return entry;
    })
  );

  return sortByDateDesc(entries.filter((entry): entry is NewsEntry => entry !== null));
}

export async function getNewsBySlug(slug: string) {
  const entries = await getAllNews();
  return entries.find((entry) => entry.slug === slug);
}
