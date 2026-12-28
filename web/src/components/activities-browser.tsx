"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/i18n/config";

export type ActivityCategory = "seminar" | "student" | "ceremony" | "community";

export type ActivityCardItem = {
  slug: string;
  title: string;
  summary: string;
  dateText: string;
  metaLine: string;
  organizer: string;
  imageSrc: string;
  imageAlt: string;
  category: ActivityCategory;
};

export function ActivitiesBrowser({
  locale,
  items,
  noticeText,
  isError,
  emptyText,
  units,
  labels,
}: {
  locale: Locale;
  items: ActivityCardItem[];
  noticeText: string;
  isError: boolean;
  emptyText: string;
  units: readonly { name: string; tag: string }[];
  labels: {
    countPrefix: string;
    countSuffix: string;
    filterAll: string;
    filterSeminar: string;
    filterStudent: string;
    filterCeremony: string;
    filterCommunity: string;
    emptyFilter: string;
    readMore: string;
    categoriesTitle: string;
    unitsTitle: string;
    submitBoxTitle: string;
    submitBoxDesc: string;
    submitBoxCta: string;
  };
}) {
  const [category, setCategory] = useState<"all" | ActivityCategory>("all");

  const categories: { id: "all" | ActivityCategory; label: string }[] = [
    { id: "all", label: labels.filterAll },
    { id: "seminar", label: labels.filterSeminar },
    { id: "student", label: labels.filterStudent },
    { id: "ceremony", label: labels.filterCeremony },
    { id: "community", label: labels.filterCommunity },
  ];

  const categoryLabels: Record<ActivityCategory, string> = {
    seminar: labels.filterSeminar,
    student: labels.filterStudent,
    ceremony: labels.filterCeremony,
    community: labels.filterCommunity,
  };

  const filtered = category === "all" ? items : items.filter((item) => item.category === category);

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
            <div className="lg:col-span-8 grid gap-gutter-lg md:grid-cols-2">
              {!isError && items.length === 0 && <p className="md:col-span-2 content-card">{emptyText}</p>}
              {!isError && items.length > 0 && filtered.length === 0 && (
                <p className="md:col-span-2 content-card text-light-on-surface-variant">{labels.emptyFilter}</p>
              )}

              {filtered.map((item) => (
                <article key={item.slug} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
                  <div className="relative border-b border-light-outline-variant bg-light-surface-container-low">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      width={960}
                      height={540}
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="aspect-video w-full object-cover"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-1 flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                      <span className="px-gutter-sm py-0.5 rounded-sm bg-light-secondary-container/60 text-light-primary font-label text-label-sm uppercase">
                        {categoryLabels[item.category]}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {item.dateText}
                      </span>
                    </div>
                    <h2 className="mt-gutter-sm font-title text-title-lg text-light-on-surface">
                      {item.title}
                    </h2>
                    <p className="mt-gutter-xs flex-1 font-body text-body-md text-light-on-surface-variant">
                      {item.summary}
                    </p>
                    <p className="mt-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                      {item.metaLine}
                    </p>
                    <div className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-2">
                      <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {item.organizer}
                      </span>
                      <Link
                        href={`/${locale}/kegiatan/${item.slug}`}
                        className="shrink-0 inline-flex items-center px-gutter-sm py-1.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
                      >
                        {labels.readMore}
                        <span className="sr-only">: {item.title}</span>
                      </Link>
                    </div>
                  </div>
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
                <h2 className="font-title text-title-md text-light-on-surface flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">groups</span>
                  {labels.unitsTitle}
                </h2>
                <dl className="mt-gutter-md divide-y divide-light-outline-variant">
                  {units.map((u) => (
                    <div key={u.name} className="py-gutter-sm flex items-center justify-between gap-2">
                      <dt className="font-body text-body-sm text-light-on-surface">{u.name}</dt>
                      <dd className="font-label text-label-sm text-light-primary shrink-0">{u.tag}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="bg-primary-deep text-light-on-primary rounded-md p-gutter-lg border-t-4 border-accent-gold">
                <h2 className="font-title text-title-md text-light-on-primary flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-accent-gold" aria-hidden="true">event_available</span>
                  {labels.submitBoxTitle}
                </h2>
                <p className="mt-gutter-sm font-body text-body-sm text-light-secondary-container">
                  {labels.submitBoxDesc}
                </p>
                <a
                  href="#kontak"
                  className="mt-gutter-md inline-flex w-full items-center justify-center gap-gutter-xs rounded-sm bg-accent-gold px-gutter-md py-gutter-sm font-label text-label-md text-primary-deep hover:opacity-90"
                >
                  {labels.submitBoxCta}
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
                </a>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
