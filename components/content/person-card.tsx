import Image from "next/image";
import { type PersonEntry } from "@/lib/content/schemas";
import { getInitials } from "@/lib/format";

export function PersonCard({
  person,
  compact = false,
}: {
  person: PersonEntry;
  compact?: boolean;
}) {
  return (
    <article className="border border-border bg-surface p-5">
      <div className={`${compact ? "items-start" : "items-center"} flex gap-4`}>
        {person.image ? (
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-border bg-brand-soft">
            <Image
              src={person.image}
              alt={person.name}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-soft font-serif text-xl text-brand">
            {getInitials(person.name)}
          </div>
        )}
        <div>
          <h3 className="font-serif text-2xl leading-snug text-ink">{person.name}</h3>
          <p className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-brand">
            {person.role}
          </p>
        </div>
      </div>
      <div className="content-flow mt-4 text-sm leading-6 text-muted">
        <p>{person.bio}</p>
        <p>
          <span className="font-semibold text-ink">Research focus:</span> {person.focus}
        </p>
        {person.email ? (
          <p>
            <span className="font-semibold text-ink">Contact:</span> {person.email}
          </p>
        ) : null}
      </div>
    </article>
  );
}
