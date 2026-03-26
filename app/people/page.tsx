import { PersonCard } from "@/components/content/person-card";
import { PageIntro } from "@/components/ui/page-intro";
import { pageContent } from "@/data/page-content";
import { getPeopleGroups } from "@/lib/content/people";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "People",
  "People page with grouped sample profiles for SD Lab."
);

export default async function PeoplePage() {
  const peopleGroups = await getPeopleGroups();

  return (
    <div>
      <PageIntro
        eyebrow={pageContent.people.intro.eyebrow}
        title={pageContent.people.intro.title}
        intro={pageContent.people.intro.intro}
      >
        <p className="font-semibold text-ink">{pageContent.people.asideTitle}</p>
        <ul className="mt-3 space-y-2">
          {pageContent.people.asideItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageIntro>

      <section className="bg-paper">
        <div className="container-shell py-10 space-y-10">
          {peopleGroups.map((group) => (
            <section key={group.group}>
              <h2 className="font-serif text-3xl text-ink">{group.label}</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {group.people.map((person) => (
                  <PersonCard key={person.slug} person={person} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
