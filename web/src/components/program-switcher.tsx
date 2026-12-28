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
    <div className="flex flex-col gap-gutter-xs w-full md:w-80">
      <label
        htmlFor="prodi-selector"
        className="font-label text-label-sm text-light-secondary-container uppercase"
      >
        {label}
      </label>
      <select
        id="prodi-selector"
        value={currentSlug}
        onChange={(event) => {
          router.push(`/${locale}/program-studi/${event.target.value}`);
        }}
        className="rounded-sm border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-accent-gold focus:ring-accent-gold cursor-pointer"
      >
        {programs.map((item) => (
          <option key={item.slug} value={item.slug}>
            {item.degree} {item.name}
          </option>
        ))}
      </select>
    </div>
  );
}
