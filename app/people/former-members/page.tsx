import { PersonCard } from "@/components/content/person-card";
import { PageIntro } from "@/components/ui/page-intro";
import { pageContent } from "@/data/page-content";
import { getFormerMembers } from "@/lib/content/people";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "Former members",
  "Archived list of sample former members for SD Lab."
);

export default async function FormerMembersPage() {
  const formerMembers = await getFormerMembers();

  return (
    <div>
      <PageIntro
        eyebrow={pageContent.formerMembers.intro.eyebrow}
        title={pageContent.formerMembers.intro.title}
        intro={pageContent.formerMembers.intro.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "People", href: "/people" },
          { label: "Former members" },
        ]}
      >
        <p className="font-semibold text-ink">{pageContent.formerMembers.asideTitle}</p>
        {pageContent.formerMembers.asideParagraphs.map((paragraph) => (
          <p key={paragraph} className="mt-3">
            {paragraph}
          </p>
        ))}
      </PageIntro>

      <section className="bg-paper">
        <div className="container-shell py-10">
          <div className="space-y-5">
            {formerMembers.map((person) => (
              <PersonCard key={person.slug} person={person} compact />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
