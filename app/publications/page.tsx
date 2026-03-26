import { PublicationList } from "@/components/content/publication-list";
import { PageIntro } from "@/components/ui/page-intro";
import { pageContent } from "@/data/page-content";
import { publications } from "@/data/publications";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "Publications",
  "Chronological publication list presented in a scholarly citation format."
);

export default function PublicationsPage() {
  return (
    <div>
      <PageIntro
        eyebrow={pageContent.publications.intro.eyebrow}
        title={pageContent.publications.intro.title}
        intro={pageContent.publications.intro.intro}
      >
        <p className="font-semibold text-ink">{pageContent.publications.asideTitle}</p>
        <ul className="mt-3 space-y-2">
          {pageContent.publications.asideItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageIntro>

      <section className="bg-paper">
        <div className="container-shell py-10">
          <PublicationList items={publications} />
        </div>
      </section>
    </div>
  );
}
