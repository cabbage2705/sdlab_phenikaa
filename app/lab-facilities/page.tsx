import { FacilityCard } from "@/components/content/facility-card";
import { PageIntro } from "@/components/ui/page-intro";
import { SectionHeading } from "@/components/ui/section-heading";
import { facilities, facilityInventory } from "@/data/facilities";
import { pageContent } from "@/data/page-content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "Lab facilities",
  "Overview of sample facilities and shared spaces for SD Lab."
);

export default function LabFacilitiesPage() {
  return (
    <div>
      <PageIntro
        eyebrow={pageContent.labFacilities.intro.eyebrow}
        title={pageContent.labFacilities.intro.title}
        intro={pageContent.labFacilities.intro.intro}
      >
        <p className="font-semibold text-ink">{pageContent.labFacilities.asideTitle}</p>
        <ul className="mt-3 space-y-2">
          {pageContent.labFacilities.asideItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </PageIntro>

      <section className="border-b border-border bg-paper">
        <div className="container-shell py-10">
          <SectionHeading
            eyebrow={pageContent.labFacilities.inventory.eyebrow}
            title={pageContent.labFacilities.inventory.title}
            description={pageContent.labFacilities.inventory.description}
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {facilityInventory.map((item) => (
              <li key={item} className="flex gap-3 border border-border bg-surface px-4 py-3 text-sm leading-6 text-ink">
                <span className="mt-[0.55rem] h-1.5 w-1.5 rounded-full bg-brand" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface">
        <div className="container-shell py-10">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {facilities.map((facility) => (
              <FacilityCard key={facility.name} facility={facility} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
