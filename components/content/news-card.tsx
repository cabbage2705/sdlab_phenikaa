import Link from "next/link";
import { FigureFrame } from "@/components/ui/figure-frame";
import { type NewsEntry } from "@/lib/content/schemas";
import { formatDate } from "@/lib/format";

type NewsCardProps = {
  item: NewsEntry;
  variant?: "feature" | "list" | "compact";
};

export function NewsCard({ item, variant = "list" }: NewsCardProps) {
  if (variant === "compact") {
    return (
      <article className="overflow-hidden border border-border bg-surface">
        <div className="grid gap-0 sm:grid-cols-[180px,1fr]">
          <FigureFrame src={item.image} alt={item.title} ratio="aspect-[5/4]" />
          <div className="p-4">
            <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              <span>{item.category}</span>
              <span className="text-muted">{formatDate(item.date)}</span>
            </div>
            <h3 className="mt-3 font-serif text-xl leading-snug text-ink">
              <Link href={item.url} className="transition-colors hover:text-brand">
                {item.title}
              </Link>
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">{item.summary}</p>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "feature") {
    return (
      <article className="overflow-hidden border border-border bg-surface">
        <FigureFrame
          src={item.image}
          alt={item.title}
          ratio="aspect-[16/10]"
          caption="Feature image placeholder"
        />
        <div className="p-5">
          <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            <span>{item.category}</span>
            <span className="text-muted">{formatDate(item.date)}</span>
          </div>
          <h3 className="mt-3 font-serif text-[1.7rem] leading-snug text-ink">
            <Link href={item.url} className="transition-colors hover:text-brand">
              {item.title}
            </Link>
          </h3>
          <p className="mt-4 text-base leading-7 text-muted">{item.summary}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="overflow-hidden border border-border bg-surface sm:grid sm:grid-cols-[260px,1fr]">
      <FigureFrame src={item.image} alt={item.title} ratio="aspect-[4/3]" />
      <div className="p-5">
        <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
          <span>{item.category}</span>
          <span className="text-muted">{formatDate(item.date)}</span>
        </div>
        <h3 className="mt-3 font-serif text-2xl leading-snug text-ink">
          <Link href={item.url} className="transition-colors hover:text-brand">
            {item.title}
          </Link>
        </h3>
        <p className="mt-4 text-base leading-7 text-muted">{item.summary}</p>
      </div>
    </article>
  );
}
