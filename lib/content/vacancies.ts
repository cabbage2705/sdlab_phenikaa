import "server-only";

import { vacancyFrontmatterSchema, type VacancyEntry } from "@/lib/content/schemas";
import {
  getContentPath,
  readDirectoryFiles,
  readMdxDocument,
  sortByOrder,
} from "@/lib/content/utils";

const VACANCIES_DIRECTORY = getContentPath("vacancies");

export async function getAllVacancies() {
  const files = await readDirectoryFiles(VACANCIES_DIRECTORY, ".mdx");
  const entries = await Promise.all(
    files.map(async (filename) => {
      const document = await readMdxDocument(
        VACANCIES_DIRECTORY,
        filename,
        vacancyFrontmatterSchema
      );

      if (!document) {
        return null;
      }

      const { slug, frontmatter, body } = document;

      const entry: VacancyEntry = {
        slug,
        body,
        url: `/vacancies/${slug}`,
        ...frontmatter,
      };

      return entry;
    })
  );

  return sortByOrder(entries.filter((entry): entry is VacancyEntry => entry !== null));
}

export async function getVacancyBySlug(slug: string) {
  const entries = await getAllVacancies();
  return entries.find((entry) => entry.slug === slug);
}
