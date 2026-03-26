import Link from "next/link";
import { footerGroups, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-shell py-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr,0.8fr]">
          <div className="max-w-md">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
              Contact details
            </p>
            <h2 className="mt-2 font-serif text-2xl text-ink">{siteConfig.name}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{siteConfig.institution}</p>
            <div className="mt-5 space-y-2 text-sm leading-6 text-ink">
              {siteConfig.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="pt-2 text-brand">{siteConfig.email}</p>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-brand">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-border pt-4 text-sm text-muted">
          Copyright 2026. Demo academic front-end for SD Lab, Simulation and Design Lab.
        </div>
      </div>
    </footer>
  );
}
