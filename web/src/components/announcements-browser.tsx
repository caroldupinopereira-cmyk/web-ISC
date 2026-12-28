"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/i18n/config";

export type AnnouncementCategory = "academic" | "scholarship" | "admission" | "calendar";

export type AnnouncementCardItem = {
  slug: string;
  title: string;
  summary: string;
  dateText: string;
  refCode: string;
  category: AnnouncementCategory;
};

export function AnnouncementsBrowser({
  locale,
  items,
  noticeText,
  isError,
  emptyText,
  deadlines,
  archiveRows,
  labels,
}: {
  locale: Locale;
  items: AnnouncementCardItem[];
  noticeText: string;
  isError: boolean;
  emptyText: string;
  deadlines: readonly { date: string; title: string }[];
  archiveRows: readonly { label: string; value: string }[];
  labels: {
    countPrefix: string;
    countSuffix: string;
    filterAll: string;
    filterAcademic: string;
    filterScholarship: string;
    filterAdmission: string;
    filterCalendar: string;
    emptyFilter: string;
    featuredTag: string;
    readMore: string;
    categoriesTitle: string;
    deadlinesTitle: string;
    archiveTitle: string;
  };
}) {
  const [category, setCategory] = useState<"all" | AnnouncementCategory>("all");

  const categories: { id: "all" | AnnouncementCategory; label: string }[] = [
    { id: "all", label: labels.filterAll },
    { id: "academic", label: labels.filterAcademic },
    { id: "scholarship", label: labels.filterScholarship },
    { id: "admission", label: labels.filterAdmission },
    { id: "calendar", label: labels.filterCalendar },
  ];

  const categoryLabels: Record<AnnouncementCategory, string> = {
    academic: labels.filterAcademic,
    scholarship: labels.filterScholarship,
    admission: labels.filterAdmission,
    calendar: labels.filterCalendar,
  };

  const filtered = category === "all" ? items : items.filter((item) => item.category === category);
  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-gutter-md">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label={labels.filterAll}>
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-md transition-colors duration-state-change ease-state-change ${
                    active
                      ? "bg-light-primary text-light-on-primary"
                      : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <span className="font-label text-label-md text-light-primary tabular-nums">
            {labels.countPrefix} {filtered.length} {labels.countSuffix}
          </span>
        </div>
      </section>

      <section className="py-gutter-xl bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin space-y-gutter-lg">
          <p className="archive-notice" role={isError ? "alert" : undefined}>
            {noticeText}
          </p>

          <div className="grid gap-gutter-xl lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 space-y-gutter-md">
              {!isError && items.length === 0 && <p className="content-card">{emptyText}</p>}
              {!isError && items.length > 0 && filtered.length === 0 && (
                <p className="content-card text-light-on-surface-variant">{labels.emptyFilter}</p>
              )}

              {featured && (
                <article className="bg-light-secondary-container/25 border-2 border-light-primary rounded-md p-gutter-lg sm:p-gutter-xl">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm uppercase">
                        {labels.featuredTag} · {categoryLabels[featured.category]}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {featured.refCode}
                      </span>
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {featured.dateText}
                    </span>
                  </div>
                  <h2 className="mt-gutter-md font-headline text-headline-sm text-light-on-surface">
                    {featured.title}
                  </h2>
                  <p className="mt-gutter-sm font-body text-body-md text-light-on-surface-variant leading-relaxed">
                    {featured.summary}
                  </p>
                  <Link
                    href={`/${locale}/pengumuman/${featured.slug}`}
                    className="mt-gutter-md inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
                  >
                    {labels.readMore}
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">chevron_right</span>
                  </Link>
                </article>
              )}

              {rest.map((item) => (
                <article key={item.slug} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg hover:border-light-primary transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-sm bg-light-secondary-container/60 text-light-primary font-label text-label-sm uppercase">
                        {categoryLabels[item.category]}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {item.refCode}
                      </span>
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {item.dateText}
                    </span>
                  </div>
                  <h2 className="mt-gutter-sm font-title text-title-lg text-light-on-surface">
                    <Link href={`/${locale}/pengumuman/${item.slug}`} className="hover:text-light-primary hover:underline">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-gutter-xs font-body text-body-md text-light-on-surface-variant">
                    {item.summary}
                  </p>
                  <Link
                    href={`/${locale}/pengumuman/${item.slug}`}
                    className="mt-gutter-sm inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline"
                  >
                    {labels.readMore}
                    <span className="sr-only">: {item.title}</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
                  </Link>
                </article>
              ))}
            </div>

            <aside className="lg:col-span-4 space-y-gutter-lg">
              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg">
                <h2 className="font-title text-title-md text-light-on-surface flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">account_tree</span>
                  {labels.categoriesTitle}
                </h2>
                <ul className="mt-gutter-md divide-y divide-light-outline-variant">
                  {categories.slice(1).map((cat) => (
                    <li key={cat.id}>
                      <button
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className="w-full py-gutter-sm flex items-center justify-between text-left font-body text-body-md text-light-on-surface hover:text-light-primary"
                      >
                        <span>{cat.label}</span>
                        <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">arrow_forward</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg">
                <h2 className="font-title text-title-md text-light-on-surface">
                  {labels.deadlinesTitle}
                </h2>
                <ul className="mt-gutter-md space-y-gutter-sm">
                  {deadlines.map((d) => (
                    <li key={d.title} className="rounded-sm bg-light-surface-container-low p-gutter-sm border-l-3 border-l-light-primary">
                      <p className="font-label text-label-sm text-light-primary">{d.date}</p>
                      <p className="mt-0.5 font-body text-body-md font-semibold text-light-on-surface">{d.title}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg">
                <h2 className="font-title text-title-md text-light-on-surface">
                  {labels.archiveTitle}
                </h2>
                <dl className="mt-gutter-md divide-y divide-light-outline-variant">
                  {archiveRows.map((row) => (
                    <div key={row.label} className="py-gutter-sm flex items-center justify-between gap-2">
                      <dt className="font-body text-body-sm text-light-on-surface-variant">{row.label}</dt>
                      <dd className="font-label text-label-sm text-light-primary">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
