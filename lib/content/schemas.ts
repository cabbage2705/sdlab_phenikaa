import { z } from "zod";

const trimmedStringSchema = z.preprocess(
  (value) => (typeof value === "string" ? value.trim() : value),
  z.string().min(1)
);

const imagePathSchema = z
  .string()
  .min(1)
  .refine((value) => value.startsWith("/"), "Image paths must start with '/'.");

const defaultIntegerSchema = (defaultValue: number) =>
  z.preprocess((value) => {
    if (value === "" || value === null || value === undefined) {
      return undefined;
    }

    return value;
  }, z.coerce.number().int().default(defaultValue));

const optionalStringSchema = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((value) => {
    if (typeof value === "string" && value.trim() === "") {
      return undefined;
    }

    return value;
  }, schema.optional());

const optionalImagePathSchema = z.preprocess((value) => {
  if (typeof value !== "string") {
    return value;
  }

  const normalized = value.trim();

  if (!normalized) {
    return undefined;
  }

  if (/^https?:\/\//i.test(normalized)) {
    return undefined;
  }

  if (normalized.startsWith("/")) {
    return normalized;
  }

  return `/${normalized}`;
}, imagePathSchema.optional());

const isoDateSchema = z
  .preprocess((value) => (typeof value === "string" ? value.trim() : value), z.string())
  .refine((value) => !Number.isNaN(Date.parse(value)), "Invalid date format.");

const stringListSchema = z.preprocess((value) => {
  if (!Array.isArray(value)) {
    return value;
  }

  return value
    .map((item) => {
      if (typeof item === "string") {
        return item.trim();
      }

      if (item && typeof item === "object") {
        const candidate = Object.values(item).find((entry) => typeof entry === "string");
        return typeof candidate === "string" ? candidate.trim() : "";
      }

      return "";
    })
    .filter(Boolean);
}, z.array(z.string().min(1)).default([]));

export const peopleGroupSchema = z.enum([
  "staff",
  "phd",
  "assistants",
  "bachelor",
  "former-members",
]);

export type PeopleGroup = z.infer<typeof peopleGroupSchema>;

export const peopleGroupLabels: Record<PeopleGroup, string> = {
  staff: "Staff members",
  phd: "PhD students",
  assistants: "Research assistants / master students",
  bachelor: "Bachelor students",
  "former-members": "Former members",
};

export const newsFrontmatterSchema = z.object({
  title: trimmedStringSchema,
  date: isoDateSchema,
  category: trimmedStringSchema,
  summary: trimmedStringSchema,
  image: optionalImagePathSchema,
});

export const personSchema = z.object({
  group: peopleGroupSchema.optional(),
  name: trimmedStringSchema,
  role: trimmedStringSchema,
  bio: trimmedStringSchema,
  focus: trimmedStringSchema,
  sortOrder: defaultIntegerSchema(100),
  image: optionalImagePathSchema,
  email: optionalStringSchema(z.string().email()),
});

export const studentProjectFrontmatterSchema = z.object({
  title: trimmedStringSchema,
  summary: trimmedStringSchema,
  skillLevel: trimmedStringSchema,
  status: trimmedStringSchema,
  duration: trimmedStringSchema,
  sortOrder: defaultIntegerSchema(100),
  image: optionalImagePathSchema,
});

export const vacancyFrontmatterSchema = z.object({
  title: trimmedStringSchema,
  status: trimmedStringSchema,
  summary: trimmedStringSchema,
  profile: stringListSchema,
  apply: trimmedStringSchema,
  sortOrder: defaultIntegerSchema(100),
  image: optionalImagePathSchema,
});

export type NewsFrontmatter = z.infer<typeof newsFrontmatterSchema>;
export type PersonDocument = z.infer<typeof personSchema>;
export type StudentProjectFrontmatter = z.infer<typeof studentProjectFrontmatterSchema>;
export type VacancyFrontmatter = z.infer<typeof vacancyFrontmatterSchema>;

export type NewsEntry = NewsFrontmatter & {
  slug: string;
  body: string;
  url: string;
};

export type PersonEntry = PersonDocument & {
  slug: string;
  group: PeopleGroup;
  groupLabel: string;
};

export type PeopleGroupEntries = {
  group: PeopleGroup;
  label: string;
  people: PersonEntry[];
};

export type StudentProjectEntry = StudentProjectFrontmatter & {
  slug: string;
  body: string;
  url: string;
};

export type VacancyEntry = VacancyFrontmatter & {
  slug: string;
  body: string;
  url: string;
};
