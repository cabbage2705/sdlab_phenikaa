import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { type ZodIssue, ZodType } from "zod";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export function getContentPath(...segments: string[]) {
  return path.join(CONTENT_ROOT, ...segments);
}

export function getSlugFromFilename(filename: string) {
  return filename.replace(/\.(mdx|json)$/i, "");
}

function formatIssues(issues: ZodIssue[]) {
  return issues
    .map((issue) => {
      const fieldPath = issue.path.length > 0 ? issue.path.join(".") : "root";
      return `${fieldPath}: ${issue.message}`;
    })
    .join("; ");
}

function warnInvalidContent(fullPath: string, issues: ZodIssue[]) {
  console.warn(`[content] Skipping invalid entry at ${fullPath}. ${formatIssues(issues)}`);
}

function warnUnreadableContent(fullPath: string, error: unknown) {
  const message = error instanceof Error ? error.message : "Unknown parsing error.";
  console.warn(`[content] Skipping unreadable entry at ${fullPath}. ${message}`);
}

export async function readDirectoryFiles(directory: string, extension: ".mdx" | ".json") {
  const entries = await fs.readdir(directory, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(extension))
    .map((entry) => entry.name);
}

export async function readMdxDocument<T>(
  directory: string,
  filename: string,
  schema: ZodType<T>
) {
  const fullPath = path.join(directory, filename);
  try {
    const source = await fs.readFile(fullPath, "utf8");
    const { data, content } = matter(source);
    const parsed = schema.safeParse(data);

    if (!parsed.success) {
      warnInvalidContent(fullPath, parsed.error.issues);
      return null;
    }

    return {
      slug: getSlugFromFilename(filename),
      frontmatter: parsed.data,
      body: content.trim(),
    };
  } catch (error) {
    warnUnreadableContent(fullPath, error);
    return null;
  }
}

export async function readJsonDocument<T>(
  directory: string,
  filename: string,
  schema: ZodType<T>
) {
  const fullPath = path.join(directory, filename);
  try {
    const raw = await fs.readFile(fullPath, "utf8");
    const parsed = schema.safeParse(JSON.parse(raw));

    if (!parsed.success) {
      warnInvalidContent(fullPath, parsed.error.issues);
      return null;
    }

    return {
      slug: getSlugFromFilename(filename),
      data: parsed.data,
    };
  } catch (error) {
    warnUnreadableContent(fullPath, error);
    return null;
  }
}

export function sortByDateDesc<T extends { date: string }>(items: T[]) {
  return [...items].sort(
    (left, right) => new Date(right.date).getTime() - new Date(left.date).getTime()
  );
}

export function sortByOrder<T extends { sortOrder: number; title?: string; name?: string }>(
  items: T[]
) {
  return [...items].sort((left, right) => {
    if (left.sortOrder !== right.sortOrder) {
      return left.sortOrder - right.sortOrder;
    }

    const leftLabel = left.title ?? left.name ?? "";
    const rightLabel = right.title ?? right.name ?? "";

    return leftLabel.localeCompare(rightLabel);
  });
}
