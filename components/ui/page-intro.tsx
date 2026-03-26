import { BreadcrumbItem, Breadcrumbs } from "@/components/ui/breadcrumbs";

type PageIntroProps = {
  eyebrow?: string;
  title: string;
  intro: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
};

export function PageIntro({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  children,
}: PageIntroProps) {
  return (
    <section className="border-b border-border bg-surface">
      <div className="container-shell py-8 sm:py-10">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
        <div className={children ? "grid gap-8 lg:grid-cols-[1.2fr,0.8fr]" : ""}>
          <div className="max-w-3xl">
            {eyebrow ? (
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="mt-2 font-serif text-3xl leading-tight text-ink sm:text-4xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              {intro}
            </p>
          </div>
          {children ? (
            <div className="rounded-sm border border-border bg-panel/60 p-5 text-sm leading-6 text-ink">
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
