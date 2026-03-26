import { type Publication } from "@/data/publications";

export function PublicationList({ items }: { items: Publication[] }) {
  const byYear = items.reduce<Record<number, Publication[]>>((groups, item) => {
    groups[item.year] ??= [];
    groups[item.year].push(item);
    return groups;
  }, {});

  const years = Object.keys(byYear)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div className="space-y-8">
      {years.map((year) => (
        <section key={year} className="border border-border bg-surface p-5 sm:p-6">
          <h2 className="font-serif text-3xl text-ink">{year}</h2>
          <ol className="citation-flow mt-5">
            {byYear[year].map((item, index) => (
              <li
                key={`${year}-${index}`}
                className="border-t border-border pt-4 first:border-t-0 first:pt-0"
              >
                <p className="text-sm font-semibold text-brand">[{index + 1}]</p>
                <p className="mt-2 text-sm leading-7 text-ink">
                  <span>{item.authors}. </span>
                  <span className="font-semibold">&quot;{item.title}.&quot; </span>
                  <span className="italic">{item.venue}</span>
                  <span>, {item.details}</span>
                </p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-brand transition-colors hover:text-ink"
                >
                  Link placeholder
                </a>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
