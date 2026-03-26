import { FigureFrame } from "@/components/ui/figure-frame";

type ContactDetail = {
  label: string;
  value: string;
};

type ContactBlockProps = {
  name: string;
  department: string;
  institution: string;
  address: string[];
  details: ContactDetail[];
};

export function ContactBlock({
  name,
  department,
  institution,
  address,
  details,
}: ContactBlockProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr,1.05fr]">
      <div className="border border-border bg-surface p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
          Contact details
        </p>
        <h2 className="mt-2 font-serif text-3xl text-ink">{name}</h2>
        <p className="mt-2 text-sm leading-6 text-muted">{department}</p>
        <p className="text-sm leading-6 text-muted">{institution}</p>

        <div className="mt-6 space-y-2 text-sm leading-6 text-ink">
          {address.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <dl className="mt-6 space-y-4">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                {detail.label}
              </dt>
              <dd className="mt-1 text-sm leading-6 text-ink">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <FigureFrame
        src="/media/map-campus.svg"
        alt="Placeholder campus map block."
        caption="Map placeholder for the lab location, campus access, and visitor orientation."
        ratio="aspect-[4/3]"
      />
    </div>
  );
}
