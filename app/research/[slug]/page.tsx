import Link from "next/link";
import { notFound } from "next/navigation";
import { ResearchCard } from "@/components/content/research-card";
import { FigureFrame } from "@/components/ui/figure-frame";
import { PageIntro } from "@/components/ui/page-intro";
import { getResearchArea, researchAreas } from "@/data/research";
import { buildMetadata } from "@/lib/metadata";

type ResearchPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return researchAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: ResearchPageProps) {
  const { slug } = await params;
  const area = getResearchArea(slug);

  if (!area) {
    return buildMetadata("Research", "Research topic not found.");
  }

  return buildMetadata(area.title, area.summary);
}

export default async function ResearchDetailPage({ params }: ResearchPageProps) {
  const { slug } = await params;
  const area = getResearchArea(slug);

  if (!area) {
    notFound();
  }

  const relatedAreas = researchAreas.filter((item) => item.slug !== area.slug);

  return (
    <div>
      <PageIntro
        eyebrow="Research"
        title={area.title}
        intro={area.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Research", href: "/research" },
          { label: area.title },
        ]}
      >
        <p className="font-semibold text-ink">Key ideas</p>
        <ul className="mt-3 space-y-2">
          {area.keyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </PageIntro>

      <section className="border-b border-border bg-paper">
        <div className="container-shell py-10">
          <div className="grid gap-8 lg:grid-cols-[1fr,0.95fr] lg:items-start">
            <FigureFrame
              src={area.figure.src}
              alt={area.figure.alt}
              caption={area.figure.caption}
              ratio="aspect-[16/11]"
            />
            <div className="border border-border bg-surface p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                Research overview
              </p>
              <div className="content-flow mt-4 text-base leading-7 text-muted">
                <p>{area.summary}</p>
                <p>
                  Each subpage is intentionally kept short and generic so it works as a
                  reusable sample page rather than as a finished research article.
                </p>
                <p>
                  <Link href="/publications" className="font-semibold text-brand hover:text-ink">
                    View related publication-style entries
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface">
        <div className="container-shell py-10">
          <div className="grid gap-6 lg:grid-cols-2">
            {area.sections.map((section) => (
              <article key={section.title} className="border border-border bg-paper/70 p-6">
                <h2 className="font-serif text-2xl text-ink">{section.title}</h2>
                <div className="content-flow mt-4 text-sm leading-7 text-muted">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets ? (
                    <ul className="space-y-2 pt-1 text-ink">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="mt-[0.55rem] h-1.5 w-1.5 rounded-full bg-brand" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="container-shell py-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                Related pages
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink">Explore other sample topics</h2>
            </div>
            <Link href="/research" className="text-sm font-semibold text-brand hover:text-ink">
              Back to research overview
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedAreas.map((related) => (
              <ResearchCard key={related.slug} area={related} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
