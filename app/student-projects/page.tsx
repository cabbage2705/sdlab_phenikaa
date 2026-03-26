import Link from "next/link";
import { PageIntro } from "@/components/ui/page-intro";
import { pageContent } from "@/data/page-content";
import { getAllStudentProjects } from "@/lib/content/student-projects";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "Student projects",
  "Student project themes, skills, durations, and recruitment status."
);

export default async function StudentProjectsPage() {
  const projectItems = await getAllStudentProjects();

  return (
    <div>
      <PageIntro
        eyebrow={pageContent.studentProjects.intro.eyebrow}
        title={pageContent.studentProjects.intro.title}
        intro={pageContent.studentProjects.intro.intro}
      >
        <p className="font-semibold text-ink">{pageContent.studentProjects.asideTitle}</p>
        <ul className="mt-3 space-y-2">
          {pageContent.studentProjects.asideItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageIntro>

      <section className="bg-paper">
        <div className="container-shell py-10">
          {projectItems.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projectItems.map((project) => (
                <article key={project.slug} className="border border-border bg-surface p-5">
                  <h2 className="font-serif text-2xl text-ink">
                    <Link href={project.url} className="transition-colors hover:text-brand">
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p>
                  <dl className="mt-5 space-y-3 text-sm leading-6">
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                        Skill level
                      </dt>
                      <dd className="text-ink">{project.skillLevel}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                        Status
                      </dt>
                      <dd className="text-ink">{project.status}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                        Typical duration
                      </dt>
                      <dd className="text-ink">{project.duration}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          ) : (
            <article className="border border-border bg-surface p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                {pageContent.studentProjects.emptyState.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink">
                {pageContent.studentProjects.emptyState.title}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
                {pageContent.studentProjects.emptyState.description}
              </p>
            </article>
          )}
        </div>
      </section>
    </div>
  );
}
