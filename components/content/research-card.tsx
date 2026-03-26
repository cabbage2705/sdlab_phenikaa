import Link from "next/link";
import { FigureFrame } from "@/components/ui/figure-frame";
import { type ResearchArea } from "@/data/research";

export function ResearchCard({ area }: { area: ResearchArea }) {
  return (
    <article className="overflow-hidden border border-border bg-surface">
      <FigureFrame src={area.figure.src} alt={area.figure.alt} ratio="aspect-[4/3]" />
      <div className="p-5">
        <h3 className="font-serif text-2xl leading-snug text-ink">
          <Link href={`/research/${area.slug}`} className="transition-colors hover:text-brand">
            {area.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted">{area.summary}</p>
        <ul className="mt-4 space-y-2 text-sm leading-6 text-ink">
          {area.keyPoints.slice(0, 2).map((point) => (
            <li key={point} className="flex gap-2">
              <span className="mt-[0.45rem] h-1.5 w-1.5 rounded-full bg-brand" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
