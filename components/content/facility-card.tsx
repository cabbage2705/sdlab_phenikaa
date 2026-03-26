import { FigureFrame } from "@/components/ui/figure-frame";
import { type Facility } from "@/data/facilities";

export function FacilityCard({ facility }: { facility: Facility }) {
  return (
    <article className="overflow-hidden border border-border bg-surface">
      <FigureFrame
        src={facility.image}
        alt={facility.name}
        ratio="aspect-[5/4]"
        caption={facility.caption}
      />
      <div className="p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
          {facility.category}
        </p>
        <h3 className="mt-2 font-serif text-2xl text-ink">{facility.name}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{facility.description}</p>
      </div>
    </article>
  );
}
