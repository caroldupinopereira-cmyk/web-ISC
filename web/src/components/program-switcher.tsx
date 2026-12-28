"use client";

import { useRouter } from "next/navigation";
import type { Locale } from "@/i18n/config";

export function ProgramSwitcher({
  locale,
  currentSlug,
  label,
  programs,
}: {
  locale: Locale;
  currentSlug: string;
  label: string;
  programs: readonly { slug: string; name: string; degree: string }[];
}) {
  const router = useRouter();

  return (
    <div className="w-full sm:w-80">
      <label
        htmlFor="program-switcher-select"
        className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-white/80"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id="program-switcher-select"
          value={currentSlug}
          onChange={(event) => {
            router.push(`/${locale}/program-studi/${event.target.value}`);
          }}
          className="w-full cursor-pointer appearance-none rounded-lg border border-white/20 bg-white px-4 py-2.5 pr-10 text-sm font-semibold text-slate-900 shadow-sm outline-none transition focus:border-[#f0ab00] focus:ring-2 focus:ring-[#f0ab00]/40"
        >
          {programs.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.degree} {item.name}
            </option>
          ))}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500"
        >
          ▾
        </span>
      </div>
    </div>
  );
}
