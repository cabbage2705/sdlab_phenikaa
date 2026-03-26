"use client";

import Link from "next/link";
import { navItems } from "@/data/navigation";

function isItemActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

type MobileNavProps = {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
};

export function MobileNav({ isOpen, pathname, onClose }: MobileNavProps) {
  return (
    <div
      id="mobile-navigation"
      className={`${isOpen ? "block" : "hidden"} border-t border-border bg-surface xl:hidden`}
    >
      <div className="container-shell py-4">
        <nav aria-label="Mobile">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const active =
                isItemActive(pathname, item.href) ||
                item.children?.some((child) => isItemActive(pathname, child.href));

              if (!item.children) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`block rounded-sm px-3 py-3 text-sm font-semibold ${
                        active ? "bg-brand-soft text-brand" : "bg-panel/40 text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <details
                    className="rounded-sm border border-border bg-panel/20"
                    open={item.children.some((child) => isItemActive(pathname, child.href))}
                  >
                    <summary className="cursor-pointer list-none px-3 py-3">
                      <p className="text-sm font-semibold text-ink">{item.label}</p>
                      {item.description ? (
                        <p className="mt-1 pr-6 text-sm leading-6 text-muted">
                          {item.description}
                        </p>
                      ) : null}
                    </summary>
                    <div className="space-y-1 border-t border-border px-3 py-2">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`block rounded-sm px-3 py-2 text-sm ${
                          isItemActive(pathname, item.href)
                            ? "bg-brand-soft font-semibold text-brand"
                            : "text-ink"
                        }`}
                      >
                        Overview
                      </Link>
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          className={`block rounded-sm px-3 py-2 text-sm ${
                            isItemActive(pathname, child.href)
                              ? "bg-brand-soft font-semibold text-brand"
                              : "text-ink"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
