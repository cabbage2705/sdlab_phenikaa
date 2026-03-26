import { GalleryGrid } from "@/components/content/gallery-grid";
import { PageIntro } from "@/components/ui/page-intro";
import { galleryItems } from "@/data/gallery";
import { pageContent } from "@/data/page-content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "Galeries",
  "Simple gallery page with placeholder lab, research, and campus imagery."
);

export default function GaleriesPage() {
  return (
    <div>
      <PageIntro
        eyebrow={pageContent.gallery.intro.eyebrow}
        title={pageContent.gallery.intro.title}
        intro={pageContent.gallery.intro.intro}
      >
        <p className="font-semibold text-ink">{pageContent.gallery.asideTitle}</p>
        <ul className="mt-3 space-y-2">
          {pageContent.gallery.asideItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageIntro>

      <section className="bg-paper">
        <div className="container-shell py-10">
          <GalleryGrid items={galleryItems} />
        </div>
      </section>
    </div>
  );
}
