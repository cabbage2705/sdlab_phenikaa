import Link from "next/link";
import { FacilityCard } from "@/components/content/facility-card";
import { NewsCard } from "@/components/content/news-card";
import { ResearchCard } from "@/components/content/research-card";
import { FigureFrame } from "@/components/ui/figure-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { facilities } from "@/data/facilities";
import { galleryItems } from "@/data/gallery";
import { homePageContent } from "@/data/page-content";
import { researchAreas } from "@/data/research";
import {
  homeHighlights,
  institutionBlock,
  siteConfig,
  welcomeContent,
} from "@/data/site";
import { getAllNews } from "@/lib/content/news";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "Home",
  "Sample academic laboratory home page for SD Lab."
);

export default async function Home() {
  const newsItems = await getAllNews();
  const [featuredNews, ...secondaryNews] = newsItems;
  const facilityHighlights = facilities.slice(0, 3);
  const galleryHighlights = galleryItems.slice(0, 3);

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="container-shell py-10 sm:py-12">
          <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr] lg:items-start">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                {homePageContent.heroEyebrow}
              </p>
              <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-ink sm:text-[3.4rem]">
                {siteConfig.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
                {siteConfig.tagline} {homePageContent.heroDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-brand">
                {homePageContent.heroLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <dl className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {homeHighlights.map((item) => (
                  <div key={item.label} className="border border-border bg-paper/70 p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                      {item.label}
                    </dt>
                    <dd className="mt-2 text-sm leading-6 text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <FigureFrame
              src="/media/photo-lab.svg"
              alt="Illustrated laboratory overview."
              caption="Compact lab overview placeholder used in place of a large marketing hero."
              ratio="aspect-[16/11]"
              priority
            />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-paper">
        <div className="container-shell py-12">
          <SectionHeading
            eyebrow={homePageContent.featuredAnnouncements.eyebrow}
            title={homePageContent.featuredAnnouncements.title}
            description={homePageContent.featuredAnnouncements.description}
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr,0.95fr]">
            {featuredNews ? <NewsCard item={featuredNews} variant="feature" /> : null}
            <div className="space-y-5">
              {secondaryNews.slice(0, 4).map((item) => (
                <NewsCard key={item.slug} item={item} variant="compact" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface">
        <div className="container-shell py-12">
          <div className="grid gap-8 lg:grid-cols-[1fr,0.95fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Welcome"
                title={welcomeContent.title}
                description={welcomeContent.paragraphs[0]}
              />
              <div className="content-flow mt-5 max-w-2xl text-base leading-7 text-muted">
                <p>{welcomeContent.paragraphs[1]}</p>
                <p>{homePageContent.welcomeExtraParagraph}</p>
              </div>
            </div>
            <FigureFrame
              src={welcomeContent.figure.src}
              alt={welcomeContent.figure.alt}
              caption={welcomeContent.figure.caption}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-paper">
        <div className="container-shell py-12">
          <SectionHeading
            eyebrow={homePageContent.researchOverview.eyebrow}
            title={homePageContent.researchOverview.title}
            description={homePageContent.researchOverview.description}
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {researchAreas.map((area) => (
              <ResearchCard key={area.slug} area={area} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface">
        <div className="container-shell py-12">
          <SectionHeading
            eyebrow={homePageContent.labShowcase.eyebrow}
            title={homePageContent.labShowcase.title}
            description={homePageContent.labShowcase.description}
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {galleryHighlights.map((item) => (
              <FigureFrame
                key={item.title}
                src={item.image}
                alt={item.title}
                caption={`${item.title}. ${item.caption}`}
                ratio="aspect-[4/3]"
              />
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {facilityHighlights.map((facility) => (
              <FacilityCard key={facility.name} facility={facility} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="container-shell py-12">
          <div className="grid gap-8 lg:grid-cols-[0.95fr,1.05fr] lg:items-start">
            <FigureFrame
              src={institutionBlock.figure.src}
              alt={institutionBlock.figure.alt}
              caption={institutionBlock.figure.caption}
            />
            <div>
              <SectionHeading
                eyebrow="Institution"
                title={institutionBlock.title}
                description={institutionBlock.paragraphs[0]}
              />
              <div className="content-flow mt-5 max-w-2xl text-base leading-7 text-muted">
                <p>{institutionBlock.paragraphs[1]}</p>
                <p>{homePageContent.institutionExtraParagraph}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
