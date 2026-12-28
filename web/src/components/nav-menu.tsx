"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";

type MenuColumn = {
  title: string;
  links: { label: string; href: string }[];
};

export function NavMenu({
  locale,
  openLabel,
  closeLabel,
  columns,
}: {
  locale: Locale;
  openLabel: string;
  closeLabel: string;
  columns: MenuColumn[];
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`isc-mega-menu-${locale}`}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/45 bg-white/10 text-white transition hover:bg-white/20"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>

      {open && (
        <div
          id={`isc-mega-menu-${locale}`}
          className="absolute inset-x-0 top-full z-40 max-h-[calc(100vh-7rem)] overflow-y-auto border-t border-white/15 bg-[#09223b] text-slate-100 shadow-2xl"
        >
          <div className="site-container grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#facc15]">
                  {col.title}
                </h2>
                <ul className="mt-3 space-y-1">
                  {col.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="inline-flex min-h-10 items-center text-sm text-slate-200 transition hover:text-[#facc15] hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
