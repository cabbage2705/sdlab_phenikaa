"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MobileNav } from "@/components/layout/mobile-nav";
import { navItems, type NavLink } from "@/data/navigation";
import { siteConfig } from "@/data/site";

function isItemActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function getCurrentSection(pathname: string) {
  return navItems.find(
    (item) =>
      item.children &&
      (isItemActive(pathname, item.href) ||
        item.children.some((child) => isItemActive(pathname, child.href)))
  );
}

function SectionSubnav({ section, pathname }: { section: NavLink; pathname: string }) {
  return (
    <div className="border-t border-border bg-paper/80">
      <div className="container-shell py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            {section.label}
          </span>
          <Link
            href={section.href}
            className={`rounded-sm border px-3 py-2 text-sm ${
              isItemActive(pathname, section.href)
                ? "border-brand bg-brand-soft font-semibold text-brand"
                : "border-border bg-surface text-ink hover:border-brand/40 hover:text-brand"
            }`}
          >
            Overview
          </Link>
          {section.children?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              className={`rounded-sm border px-3 py-2 text-sm ${
                isItemActive(pathname, child.href)
                  ? "border-brand bg-brand-soft font-semibold text-brand"
                  : "border-border bg-surface text-ink hover:border-brand/40 hover:text-brand"
              }`}
            >
              {child.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const currentSection = getCurrentSection(pathname);

  return (
    <header className="border-b border-border bg-surface">
      <div className="container-shell">
        <div className="flex items-start justify-between gap-4 py-4">
          <div className="max-w-md">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
              {siteConfig.department}
            </p>
            <Link href="/" className="mt-1 inline-block font-serif text-[1.55rem] text-ink">
              {siteConfig.shortName}
            </Link>
            <p className="mt-1 text-sm leading-6 text-muted">{siteConfig.fullName}</p>
            <p className="mt-1 text-sm leading-6 text-muted">{siteConfig.tagline}</p>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-sm border border-border px-3 py-2 text-sm font-semibold text-ink xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((current) => !current)}
          >
            <span>Menu</span>
            <span className="text-xs text-muted">{mobileOpen ? "Close" : "Open"}</span>
          </button>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex max-w-5xl flex-wrap items-center justify-end gap-x-1 gap-y-2">
              {navItems.map((item) => {
                const active =
                  isItemActive(pathname, item.href) ||
                  item.children?.some((child) => isItemActive(pathname, child.href));

                if (!item.children) {
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`inline-flex rounded-sm px-3 py-2 text-[13px] font-semibold transition-colors ${
                          active
                            ? "bg-brand-soft text-brand"
                            : "text-ink hover:bg-panel hover:text-brand"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                const expanded = openMenu === item.label;

                return (
                  <li key={item.href} className="relative">
                    <div className="flex items-stretch overflow-hidden rounded-sm border border-transparent">
                      <Link
                        href={item.href}
                        className={`inline-flex items-center px-3 py-2 text-[13px] font-semibold transition-colors ${
                          active
                            ? "bg-brand-soft text-brand"
                            : "text-ink hover:bg-panel hover:text-brand"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        className={`inline-flex items-center border-l border-border px-3 py-2 text-[12px] font-semibold transition-colors ${
                          expanded || active
                            ? "bg-brand-soft text-brand"
                            : "text-ink hover:bg-panel hover:text-brand"
                        }`}
                        aria-expanded={expanded}
                        aria-label={`Open ${item.label} menu`}
                        onClick={() =>
                          setOpenMenu((current) => (current === item.label ? null : item.label))
                        }
                      >
                        {expanded ? "Hide" : "More"}
                      </button>
                    </div>

                    {expanded ? (
                      <div className="absolute right-0 top-full z-20 mt-2 w-[26rem] border border-border bg-surface p-3 shadow-[0_14px_38px_rgba(24,35,45,0.08)]">
                        <div className="border-b border-border pb-3">
                          <Link
                            href={item.href}
                            className="block rounded-sm px-3 py-2 hover:bg-panel"
                          >
                            <p className="text-sm font-semibold text-ink">{item.label} overview</p>
                            {item.description ? (
                              <p className="mt-1 text-sm leading-6 text-muted">
                                {item.description}
                              </p>
                            ) : null}
                          </Link>
                        </div>
                        <ul className="space-y-1 pt-3">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className={`block rounded-sm px-3 py-3 transition-colors ${
                                  isItemActive(pathname, child.href)
                                    ? "bg-brand-soft text-brand"
                                    : "text-ink hover:bg-panel hover:text-brand"
                                }`}
                              >
                                <p className="text-sm font-semibold">{child.label}</p>
                                {child.description ? (
                                  <p className="mt-1 text-sm leading-6 text-muted">
                                    {child.description}
                                  </p>
                                ) : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      <MobileNav
        isOpen={mobileOpen}
        pathname={pathname}
        onClose={() => {
          setMobileOpen(false);
          setOpenMenu(null);
        }}
      />

      {currentSection ? <SectionSubnav section={currentSection} pathname={pathname} /> : null}
    </header>
  );
}
