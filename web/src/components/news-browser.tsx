"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";

export type NewsCategory = "achievement" | "research" | "campus" | "cooperation";

export type NewsCardItem = {
  slug: string;
  title: string;
  summary: string;
  dateText: string;
  imageSrc: string;
  imageAlt: string;
  category: NewsCategory;
};

export function NewsBrowser({
  locale,
  posts,
  noticeText,
  isError,
  emptyText,
  demoCaption,
  labels,
  sidebar,
}: {
  locale: Locale;
  posts: NewsCardItem[];
  noticeText: string;
  isError: boolean;
  emptyText: string;
  demoCaption: string;
  labels: {
    featuredBadge: string;
    demoLabel: string;
    readMore: string;
    countPrefix: string;
    countSuffix: string;
    filterAll: string;
    filterAchievement: string;
    filterResearch: string;
    filterCampus: string;
    filterCooperation: string;
    emptyFilter: string;
  };
  sidebar: ReactNode;
}) {
  const [category, setCategory] = useState<"all" | NewsCategory>("all");

  const categories: { id: "all" | NewsCategory; label: string }[] = [
    { id: "all", label: labels.filterAll },
    { id: "achievement", label: labels.filterAchievement },
    { id: "research", label: labels.filterResearch },
    { id: "campus", label: labels.filterCampus },
    { id: "cooperation", label: labels.filterCooperation },
  ];

  const categoryLabels: Record<NewsCategory, string> = {
    achievement: labels.filterAchievement,
    research: labels.filterResearch,
    campus: labels.filterCampus,
    cooperation: labels.filterCooperation,
  };

  const filtered = category === "all" ? posts : posts.filter((item) => item.category === category);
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
        <div className="max-w-7xl mx-auto px-page-margin space-y-gutter-xl">
          <p className="archive-notice" role={isError ? "alert" : undefined}>
            {noticeText}
          </p>

          {!isError && posts.length === 0 && (
            <p className="content-card">{emptyText}</p>
          )}

          {!isError && posts.length > 0 && filtered.length === 0 && (
            <p className="content-card text-light-on-surface-variant">{labels.emptyFilter}</p>
          )}

          {featured && (
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden grid lg:grid-cols-12 shadow-sm">
              <div className="relative min-h-64 lg:col-span-6 bg-light-surface-container-low">
                <Image
                  src={featured.imageSrc}
                  alt={featured.imageAlt}
                  width={1280}
                  height={720}
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-gutter-lg lg:p-gutter-xl lg:col-span-6 flex flex-col justify-between gap-gutter-md">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm bg-accent-gold/20 text-primary-deep font-label text-label-sm uppercase">
                      {labels.featuredBadge} · {categoryLabels[featured.category]}
                    </span>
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
                </div>
                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {demoCaption}
                  </span>
                  <Link
                    href={`/${locale}/berita/${featured.slug}`}
                    className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
                  >
                    {labels.readMore}
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </article>
          )}

          <div className="grid gap-gutter-xl lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 grid gap-gutter-lg md:grid-cols-2">
              {rest.map((post) => (
                <article key={post.slug} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
                  <div className="relative border-b border-light-outline-variant bg-light-surface-container-low">
                    <Image
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      width={1280}
                      height={720}
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="aspect-video w-full object-cover"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-1 flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                      <span className="px-gutter-sm py-0.5 rounded-sm bg-light-secondary-container/60 text-light-primary font-label text-label-sm uppercase">
                        {categoryLabels[post.category]}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {post.dateText}
                      </span>
                    </div>
                    <h2 className="mt-gutter-sm font-title text-title-lg text-light-on-surface">
                      {post.title}
                    </h2>
                    <p className="mt-gutter-xs flex-1 font-body text-body-md text-light-on-surface-variant">
                      {post.summary}
                    </p>
                    <div className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                      <Link
                        href={`/${locale}/berita/${post.slug}`}
                        className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline"
                      >
                        {labels.readMore}
                        <span className="sr-only">: {post.title}</span>
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
              {rest.length === 0 && featured && (
                <div className="md:col-span-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-light-primary">{labels.demoLabel}</span>
                  <p className="font-body text-body-md text-light-on-surface-variant">{noticeText}</p>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-gutter-lg">
              {sidebar}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
