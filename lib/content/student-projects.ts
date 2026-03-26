import "server-only";

import {
  studentProjectFrontmatterSchema,
  type StudentProjectEntry,
} from "@/lib/content/schemas";
import {
  getContentPath,
  readDirectoryFiles,
  readMdxDocument,
  sortByOrder,
} from "@/lib/content/utils";

const PROJECTS_DIRECTORY = getContentPath("student-projects");

export async function getAllStudentProjects() {
  const files = await readDirectoryFiles(PROJECTS_DIRECTORY, ".mdx");
  const entries = await Promise.all(
    files.map(async (filename) => {
      const document = await readMdxDocument(
        PROJECTS_DIRECTORY,
        filename,
        studentProjectFrontmatterSchema
      );

      if (!document) {
        return null;
      }

      const { slug, frontmatter, body } = document;

      const entry: StudentProjectEntry = {
        slug,
        body,
        url: `/student-projects/${slug}`,
        ...frontmatter,
      };

      return entry;
    })
  );

  return sortByOrder(
    entries.filter((entry): entry is StudentProjectEntry => entry !== null)
  );
}

export async function getStudentProjectBySlug(slug: string) {
  const entries = await getAllStudentProjects();
  return entries.find((entry) => entry.slug === slug);
}
