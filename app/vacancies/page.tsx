import Link from "next/link";
import { PageIntro } from "@/components/ui/page-intro";
import { pageContent } from "@/data/page-content";
import { getAllVacancies } from "@/lib/content/vacancies";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "Vacancies",
  "Open roles, application guidance, and a general-interest pathway for the lab."
);

export default async function VacanciesPage() {
  const vacancies = await getAllVacancies();

  return (
    <div>
      <PageIntro
        eyebrow={pageContent.vacancies.intro.eyebrow}
        title={pageContent.vacancies.intro.title}
        intro={pageContent.vacancies.intro.intro}
      >
        <p className="font-semibold text-ink">{pageContent.vacancies.asideTitle}</p>
        <ul className="mt-3 space-y-2">
          {pageContent.vacancies.asideItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageIntro>

      <section className="border-b border-border bg-paper">
        <div className="container-shell py-10">
          {vacancies.length > 0 ? (
            <div className="space-y-6">
              {vacancies.map((vacancy) => (
                <article key={vacancy.title} className="border border-border bg-surface p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                      {vacancy.status}
                    </p>
                  </div>
                  <h2 className="mt-2 font-serif text-3xl text-ink">
                    <Link href={vacancy.url} className="transition-colors hover:text-brand">
                      {vacancy.title}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
                    {vacancy.summary}
                  </p>
                  <div className="mt-6 grid gap-6 lg:grid-cols-[0.85fr,1.15fr]">
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
                        Expected profile
                      </h3>
                      {vacancy.profile.length > 0 ? (
                        <ul className="mt-3 space-y-2 text-sm leading-6 text-ink">
                          {vacancy.profile.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="mt-[0.55rem] h-1.5 w-1.5 rounded-full bg-brand" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-3 text-sm leading-6 text-muted">
                          Profile details will be added soon.
                        </p>
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
                        How to apply
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-muted">{vacancy.apply}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <article className="border border-border bg-surface p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                {pageContent.vacancies.emptyState.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink">
                {pageContent.vacancies.emptyState.title}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
                {pageContent.vacancies.emptyState.description}
              </p>
            </article>
          )}
        </div>
      </section>

      <section className="bg-surface">
        <div className="container-shell py-10">
          <article className="border border-border bg-panel/50 p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              {pageContent.vacancies.generalInterest.title}
            </p>
            <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
              {pageContent.vacancies.generalInterest.description}
            </p>
            <ol className="mt-5 space-y-2 text-sm leading-6 text-ink">
              {pageContent.vacancies.generalInterest.steps.map((step, index) => (
                <li key={step}>
                  <span className="font-semibold text-brand">{index + 1}. </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </section>
    </div>
  );
}
