import "server-only";

import {
  peopleGroupLabels,
  peopleGroupSchema,
  personSchema,
  type PeopleGroup,
  type PeopleGroupEntries,
  type PersonEntry,
} from "@/lib/content/schemas";
import {
  getContentPath,
  readDirectoryFiles,
  readJsonDocument,
  sortByOrder,
} from "@/lib/content/utils";

async function readPeopleFromFolder(folderGroup: PeopleGroup) {
  const directory = getContentPath("people", folderGroup);
  const files = await readDirectoryFiles(directory, ".json");
  const entries = await Promise.all(
    files.map(async (filename) => {
      const document = await readJsonDocument(directory, filename, personSchema);

      if (!document) {
        return null;
      }

      const { slug, data } = document;
      const personData = { ...data };
      const resolvedGroup = data.group ?? folderGroup;

      if (data.group && data.group !== folderGroup) {
        console.warn(
          `[content] Person group mismatch for ${filename}. Using '${data.group}' from file instead of folder '${folderGroup}'.`
        );
      }

      delete personData.group;

      const entry: PersonEntry = {
        slug,
        ...personData,
        group: resolvedGroup,
        groupLabel: peopleGroupLabels[resolvedGroup],
      };

      return entry;
    })
  );

  return entries.filter((entry): entry is PersonEntry => entry !== null);
}

async function getAllPeopleEntries() {
  const groups = peopleGroupSchema.options as PeopleGroup[];
  const nestedEntries = await Promise.all(groups.map(readPeopleFromFolder));

  return nestedEntries.flat();
}

export async function getPeopleGroups() {
  const orderedGroups = peopleGroupSchema.options.filter(
    (group) => group !== "former-members"
  ) as PeopleGroup[];
  const entries = await getAllPeopleEntries();

  const groups = orderedGroups.map((group) => {
    const groupEntry: PeopleGroupEntries = {
      group,
      label: peopleGroupLabels[group],
      people: sortByOrder(entries.filter((entry) => entry.group === group)),
    };

    return groupEntry;
  });

  return groups;
}

export async function getFormerMembers() {
  const entries = await getAllPeopleEntries();
  return sortByOrder(entries.filter((entry) => entry.group === "former-members"));
}
