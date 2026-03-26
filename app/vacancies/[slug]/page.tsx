import { notFound } from "next/navigation";
import { RichText } from "@/components/content/rich-text";
import { FigureFrame } from "@/components/ui/figure-frame";
import { PageIntro } from "@/components/ui/page-intro";
import { getAllVacancies, getVacancyBySlug } from "@/lib/content/vacancies";
import { renderMdx } from "@/lib/content/render-mdx";
import { buildMetadata } from "@/lib/metadata";

type VacancyDetailProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const entries = await getAllVacancies();
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: VacancyDetailProps) {
  const { slug } = await params;
  const entry = await getVacancyBySlug(slug);

  if (!entry) {
    return buildMetadata("Vacancies", "Vacancy entry not found.");
  }

  return buildMetadata(entry.title, entry.summary);
}

export default async function VacancyDetailPage({ params }: VacancyDetailProps) {
  const { slug } = await params;
  const entry = await getVacancyBySlug(slug);

  if (!entry) {
    notFound();
  }

  const content = await renderMdx(entry.body);

  return (
    <div>
      <PageIntro
        eyebrow="Vacancies"
        title={entry.title}
        intro={entry.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Vacancies", href: "/vacancies" },
          { label: entry.title },
        ]}
      >
        <p className="font-semibold text-ink">Vacancy details</p>
        <ul className="mt-3 space-y-2">
          <li>{entry.status}</li>
          {entry.profile.length > 0 ? (
            entry.profile.map((item) => <li key={item}>{item}</li>)
          ) : (
            <li>Profile details will be shared in the full description.</li>
          )}
        </ul>
      </PageIntro>

      <section className="bg-paper">
        <div className="container-shell py-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
            {entry.image ? (
              <FigureFrame src={entry.image} alt={entry.title} ratio="aspect-[16/11]" />
            ) : null}
            <div className="space-y-6">
              <RichText>{content}</RichText>
              <article className="border border-border bg-surface p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                  How to apply
                </p>
                <p className="mt-3 text-sm leading-6 text-muted">{entry.apply}</p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
