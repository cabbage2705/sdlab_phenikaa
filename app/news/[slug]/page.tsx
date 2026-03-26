import { notFound } from "next/navigation";
import { RichText } from "@/components/content/rich-text";
import { FigureFrame } from "@/components/ui/figure-frame";
import { PageIntro } from "@/components/ui/page-intro";
import { getAllNews, getNewsBySlug } from "@/lib/content/news";
import { renderMdx } from "@/lib/content/render-mdx";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/metadata";

type NewsDetailProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const entries = await getAllNews();
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: NewsDetailProps) {
  const { slug } = await params;
  const entry = await getNewsBySlug(slug);

  if (!entry) {
    return buildMetadata("News", "News entry not found.");
  }

  return buildMetadata(entry.title, entry.summary);
}

export default async function NewsDetailPage({ params }: NewsDetailProps) {
  const { slug } = await params;
  const entry = await getNewsBySlug(slug);

  if (!entry) {
    notFound();
  }

  const content = await renderMdx(entry.body);

  return (
    <div>
      <PageIntro
        eyebrow="News"
        title={entry.title}
        intro={entry.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "News", href: "/news" },
          { label: entry.title },
        ]}
      >
        <p className="font-semibold text-ink">Entry details</p>
        <ul className="mt-3 space-y-2">
          <li>{entry.category}</li>
          <li>{formatDate(entry.date)}</li>
        </ul>
      </PageIntro>

      <section className="bg-paper">
        <div className="container-shell py-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
            <FigureFrame src={entry.image} alt={entry.title} ratio="aspect-[16/11]" />
            <RichText>{content}</RichText>
          </div>
        </div>
      </section>
    </div>
  );
}
