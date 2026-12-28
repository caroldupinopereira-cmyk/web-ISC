"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/i18n/config";

export type ContactCopy = {
  homeBreadcrumb: string;
  breadcrumb: string;
  title: string;
  subtitle: string;
  formTitle: string;
  formSubtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  topicLabel: string;
  topics: readonly string[];
  messageLabel: string;
  messagePlaceholder: string;
  serviceHours: string;
  submitButton: string;
  successTitle: string;
  successBody: string;
  campusBadge: string;
  campusAddress: string;
  campusAlt: string;
  hours: readonly { days: string; time: string }[];
  directoryTitle: string;
  directory: readonly { name: string; contact: string }[];
};

export function ContactPortal({
  locale,
  copy,
}: {
  locale: Locale;
  copy: ContactCopy;
}) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <section className="bg-primary-deep text-light-on-primary py-gutter-xl border-b-2 border-accent-gold/40">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-sm">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-gutter-xs text-light-secondary-container"
          >
            <Link className="font-body text-body-sm hover:text-accent-gold" href={`/${locale}`}>
              {copy.homeBreadcrumb}
            </Link>
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              chevron_right
            </span>
            <span className="font-body text-body-sm text-accent-gold" aria-current="page">
              {copy.breadcrumb}
            </span>
          </nav>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
            {copy.title}
          </h1>
          <p className="font-body text-body-lg text-light-secondary-container max-w-prose text-pretty">
            {copy.subtitle}
          </p>
        </div>
      </section>

      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {copy.formTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {copy.formSubtitle}
              </p>
            </div>

            <form
              className="flex flex-col gap-gutter-md"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-name"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    {copy.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder={copy.namePlaceholder}
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-email"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    {copy.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder={copy.emailPlaceholder}
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-phone"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    {copy.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder={copy.phonePlaceholder}
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm tabular-nums focus:border-light-primary focus:ring-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-topic"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    {copy.topicLabel}
                  </label>
                  <select
                    id="contact-topic"
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                  >
                    {copy.topics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="contact-message"
                  className="font-label text-label-md text-light-on-surface"
                >
                  {copy.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  placeholder={copy.messagePlaceholder}
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                />
              </div>

              <div className="pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {copy.serviceHours}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-sm bg-light-primary text-light-on-primary hover:bg-primary-deep transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span className="font-label text-label-lg">{copy.submitButton}</span>
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    send
                  </span>
                </button>
              </div>
            </form>

            {submitted ? (
              <div
                role="status"
                className="bg-light-secondary-container/50 border border-light-primary/40 rounded-sm p-gutter-md flex items-start gap-gutter-md"
              >
                <span
                  className="material-symbols-outlined text-light-primary text-headline-md shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-title-md text-light-on-surface">
                    {copy.successTitle}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {copy.successBody}
                  </p>
                </div>
              </div>
            ) : null}
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
              <div className="h-48 relative overflow-hidden">
                <Image
                  src="/images/stitch/image-1.webp"
                  alt={copy.campusAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep via-primary-deep/70 to-transparent" />
                <div className="absolute bottom-gutter-md left-gutter-md right-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm bg-primary-deep/90 text-accent-gold px-gutter-sm py-gutter-xs rounded-sm w-fit uppercase">
                    {copy.campusBadge}
                  </span>
                  <span className="font-headline text-title-md text-light-on-primary">
                    {copy.campusAddress}
                  </span>
                </div>
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                {copy.hours.map((item) => (
                  <div key={item.days} className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {item.days}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <span
                  className="material-symbols-outlined text-light-primary text-title-lg"
                  aria-hidden="true"
                >
                  support_agent
                </span>
                <h2 className="font-headline text-title-md text-light-on-surface">
                  {copy.directoryTitle}
                </h2>
              </div>
              <ul className="flex flex-col divide-y divide-light-outline-variant">
                {copy.directory.map((unit) => (
                  <li key={unit.name} className="py-gutter-sm flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      {unit.name}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {unit.contact}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
