import { notFound } from "next/navigation";
import { RichText } from "@/components/content/rich-text";
import { FigureFrame } from "@/components/ui/figure-frame";
import { PageIntro } from "@/components/ui/page-intro";
import {
  getAllStudentProjects,
  getStudentProjectBySlug,
} from "@/lib/content/student-projects";
import { renderMdx } from "@/lib/content/render-mdx";
import { buildMetadata } from "@/lib/metadata";

type StudentProjectDetailProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const entries = await getAllStudentProjects();
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: StudentProjectDetailProps) {
  const { slug } = await params;
  const entry = await getStudentProjectBySlug(slug);

  if (!entry) {
    return buildMetadata("Student projects", "Student project entry not found.");
  }

  return buildMetadata(entry.title, entry.summary);
}

export default async function StudentProjectDetailPage({
  params,
}: StudentProjectDetailProps) {
  const { slug } = await params;
  const entry = await getStudentProjectBySlug(slug);

  if (!entry) {
    notFound();
  }

  const content = await renderMdx(entry.body);

  return (
    <div>
      <PageIntro
        eyebrow="Student projects"
        title={entry.title}
        intro={entry.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Student projects", href: "/student-projects" },
          { label: entry.title },
        ]}
      >
        <p className="font-semibold text-ink">Project details</p>
        <ul className="mt-3 space-y-2">
          <li>{entry.skillLevel}</li>
          <li>{entry.status}</li>
          <li>{entry.duration}</li>
        </ul>
      </PageIntro>

      <section className="bg-paper">
        <div className="container-shell py-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
            {entry.image ? (
              <FigureFrame src={entry.image} alt={entry.title} ratio="aspect-[16/11]" />
            ) : null}
            <RichText>{content}</RichText>
          </div>
        </div>
      </section>
    </div>
  );
}
