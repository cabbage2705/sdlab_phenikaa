import Link from "next/link";
import { ResearchCard } from "@/components/content/research-card";
import { FigureFrame } from "@/components/ui/figure-frame";
import { PageIntro } from "@/components/ui/page-intro";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageContent } from "@/data/page-content";
import { researchAreas } from "@/data/research";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "Research",
  "Overview of sample SD Lab research directions."
);

export default function ResearchPage() {
  return (
    <div>
      <PageIntro
        eyebrow={pageContent.research.intro.eyebrow}
        title={pageContent.research.intro.title}
        intro={pageContent.research.intro.intro}
      >
        <p className="font-semibold text-ink">{pageContent.research.asideTitle}</p>
        <ul className="mt-3 space-y-2">
          {pageContent.research.asideItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageIntro>

      <section className="border-b border-border bg-paper">
        <div className="container-shell py-10">
          <div className="grid gap-6 md:grid-cols-2">
            {researchAreas.map((area) => (
              <ResearchCard key={area.slug} area={area} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="container-shell py-12">
          <div className="grid gap-8 lg:grid-cols-[0.95fr,1.05fr] lg:items-start">
            <FigureFrame
              src="/media/diagram-applications.svg"
              alt="Research overview illustration."
              caption="Sample research overview figure linking themes, workflows, and outputs."
              ratio="aspect-[4/3]"
            />
            <div>
              <SectionHeading
                eyebrow={pageContent.research.connectionSection.eyebrow}
                title={pageContent.research.connectionSection.title}
                description={pageContent.research.connectionSection.description}
              />
              <div className="content-flow mt-5 text-base leading-7 text-muted">
                {pageContent.research.connectionSection.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>
                  <Link
                    href={pageContent.research.connectionSection.cta.href}
                    className="font-semibold text-brand hover:text-ink"
                  >
                    {pageContent.research.connectionSection.cta.label}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
