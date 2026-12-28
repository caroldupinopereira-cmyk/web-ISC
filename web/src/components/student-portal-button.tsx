"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";

export function StudentPortalButton({
  locale,
  label,
  title,
  description,
  closeLabel,
  adminLabel,
}: {
  locale: Locale;
  label: string;
  title: string;
  description: string;
  closeLabel: string;
  adminLabel: string;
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
        onClick={() => setOpen(true)}
        className="inline-flex min-h-8 items-center rounded bg-[#facc15] px-3 py-1 text-xs font-bold text-[#0f172a] transition hover:bg-[#fde047]"
      >
        {label}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-portal-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl">
            <button
              type="button"
              aria-label={closeLabel}
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-lg font-bold text-slate-700 hover:bg-slate-200"
            >
              ×
            </button>
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-950">
              {title}
            </span>
            <h2 id="student-portal-dialog-title" className="mt-3 text-xl font-bold text-[#0f2f44]">
              {label}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="primary-action text-sm"
              >
                {closeLabel}
              </button>
              <Link
                href={`/${locale}/admin/login`}
                prefetch={false}
                onClick={() => setOpen(false)}
                className="inline-link inline-flex min-h-11 items-center text-sm font-semibold"
              >
                {adminLabel} →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
