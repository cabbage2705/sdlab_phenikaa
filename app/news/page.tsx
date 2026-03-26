import { NewsCard } from "@/components/content/news-card";
import { PageIntro } from "@/components/ui/page-intro";
import { pageContent } from "@/data/page-content";
import { getAllNews } from "@/lib/content/news";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "News",
  "Reverse-chronological research news and announcements for SD Lab."
);

export default async function NewsPage() {
  const newsItems = await getAllNews();
  const [leadItem, ...remainingItems] = newsItems;

  return (
    <div>
      <PageIntro
        eyebrow={pageContent.news.intro.eyebrow}
        title={pageContent.news.intro.title}
        intro={pageContent.news.intro.intro}
      >
        <p className="font-semibold text-ink">{pageContent.news.asideTitle}</p>
        <ul className="mt-3 space-y-2">
          {pageContent.news.asideItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageIntro>

      <section className="bg-paper">
        <div className="container-shell py-10">
          {leadItem ? (
            <div className="space-y-5">
              <NewsCard item={leadItem} variant="feature" />
              {remainingItems.map((item) => (
                <NewsCard key={item.slug} item={item} />
              ))}
            </div>
          ) : (
            <article className="border border-border bg-surface p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                {pageContent.news.emptyState.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink">{pageContent.news.emptyState.title}</h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
                {pageContent.news.emptyState.description}
              </p>
            </article>
          )}
        </div>
      </section>
    </div>
  );
}
