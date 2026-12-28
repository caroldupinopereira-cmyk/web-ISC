"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/i18n/config";

export type AdmissionsCopy = {
  homeBreadcrumb: string;
  breadcrumb: string;
  title: string;
  subtitle: string;
  step1Title: string;
  nameLabel: string;
  namePlaceholder: string;
  idLabel: string;
  idPlaceholder: string;
  birthLabel: string;
  genderLabel: string;
  genderOptions: readonly string[];
  phoneLabel: string;
  phonePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  addressLabel: string;
  addressPlaceholder: string;
  step2Title: string;
  trackLabel: string;
  trackOptions: readonly string[];
  schoolLabel: string;
  schoolPlaceholder: string;
  choice1Label: string;
  choice2Label: string;
  step3Title: string;
  uploadDocs: readonly {
    id: string;
    icon: string;
    title: string;
    hint: string;
  }[];
  selectedFileLabel: string;
  declaration: string;
  submitButton: string;
  submitHint: string;
  successTitle: string;
  successNote: string;
  scheduleTitle: string;
  waves: readonly {
    badge: string;
    dates: string;
    exam: string;
    active: boolean;
  }[];
  feesTitle: string;
  fees: readonly {
    label: string;
    value: string;
    highlight: boolean;
  }[];
  helpTitle: string;
  helpDesc: string;
  helpPhone: string;
  helpEmail: string;
};

export function AdmissionsPortal({
  locale,
  copy,
  programs,
}: {
  locale: Locale;
  copy: AdmissionsCopy;
  programs: readonly { slug: string; name: string; degree: string }[];
}) {
  const [submitted, setSubmitted] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<Record<string, string>>({});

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
          <div className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl">
            <form
              className="flex flex-col gap-gutter-xl"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <fieldset className="flex flex-col gap-gutter-md border-b border-light-outline-variant pb-gutter-xl">
                <legend className="flex items-center gap-gutter-sm mb-gutter-xs">
                  <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary font-label text-label-md flex items-center justify-center tabular-nums">
                    1
                  </span>
                  <span className="font-title text-title-lg text-light-on-surface">
                    {copy.step1Title}
                  </span>
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="reg-nama"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {copy.nameLabel}
                    </label>
                    <input
                      id="reg-nama"
                      type="text"
                      required
                      placeholder={copy.namePlaceholder}
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="reg-nik"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {copy.idLabel}
                    </label>
                    <input
                      id="reg-nik"
                      type="text"
                      required
                      placeholder={copy.idPlaceholder}
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="reg-lahir"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {copy.birthLabel}
                    </label>
                    <input
                      id="reg-lahir"
                      type="date"
                      required
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary tabular-nums"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="reg-gender"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {copy.genderLabel}
                    </label>
                    <select
                      id="reg-gender"
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                    >
                      {copy.genderOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="reg-telp"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {copy.phoneLabel}
                    </label>
                    <input
                      id="reg-telp"
                      type="tel"
                      required
                      placeholder={copy.phonePlaceholder}
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="reg-email"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {copy.emailLabel}
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      placeholder={copy.emailPlaceholder}
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="reg-alamat"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {copy.addressLabel}
                    </label>
                    <input
                      id="reg-alamat"
                      type="text"
                      required
                      placeholder={copy.addressPlaceholder}
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                    />
                  </div>
                </div>
              </fieldset>

              <fieldset className="flex flex-col gap-gutter-md border-b border-light-outline-variant pb-gutter-xl">
                <legend className="flex items-center gap-gutter-sm mb-gutter-xs">
                  <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary font-label text-label-md flex items-center justify-center tabular-nums">
                    2
                  </span>
                  <span className="font-title text-title-lg text-light-on-surface">
                    {copy.step2Title}
                  </span>
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="reg-jalur"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {copy.trackLabel}
                    </label>
                    <select
                      id="reg-jalur"
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                    >
                      {copy.trackOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="reg-asal"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {copy.schoolLabel}
                    </label>
                    <input
                      id="reg-asal"
                      type="text"
                      required
                      placeholder={copy.schoolPlaceholder}
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="reg-prodi-1"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {copy.choice1Label}
                    </label>
                    <select
                      id="reg-prodi-1"
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                    >
                      {programs.map((program) => (
                        <option key={program.slug} value={program.slug}>
                          {program.name} ({program.degree})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="reg-prodi-2"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {copy.choice2Label}
                    </label>
                    <select
                      id="reg-prodi-2"
                      defaultValue={programs[1]?.slug ?? programs[0]?.slug}
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                    >
                      {programs.map((program) => (
                        <option key={program.slug} value={program.slug}>
                          {program.name} ({program.degree})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </fieldset>

              <fieldset className="flex flex-col gap-gutter-md">
                <legend className="flex items-center gap-gutter-sm mb-gutter-xs">
                  <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary font-label text-label-md flex items-center justify-center tabular-nums">
                    3
                  </span>
                  <span className="font-title text-title-lg text-light-on-surface">
                    {copy.step3Title}
                  </span>
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                  {copy.uploadDocs.map((doc) => {
                    const fileName = selectedFiles[doc.id];
                    return (
                      <label
                        key={doc.id}
                        className="border border-dashed border-light-outline bg-light-surface hover:border-light-primary rounded-sm p-gutter-md flex flex-col items-center text-center gap-gutter-xs cursor-pointer transition-colors duration-state-change ease-state-change"
                      >
                        <span
                          className="material-symbols-outlined text-light-primary text-headline-md"
                          aria-hidden="true"
                        >
                          {doc.icon}
                        </span>
                        <span className="font-label text-label-md text-light-on-surface">
                          {doc.title}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant break-all">
                          {fileName ? `${copy.selectedFileLabel}: ${fileName}` : doc.hint}
                        </span>
                        <input
                          type="file"
                          className="sr-only"
                          onChange={(event) => {
                            const file = event.target.files?.[0];
                            if (file) {
                              setSelectedFiles((prev) => ({ ...prev, [doc.id]: file.name }));
                            }
                          }}
                        />
                      </label>
                    );
                  })}
                </div>

                <label className="flex items-start gap-gutter-sm pt-gutter-sm cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    className="mt-1 rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
                  />
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {copy.declaration}
                  </span>
                </label>

                <div className="pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary px-gutter-lg py-gutter-sm rounded-sm transition-colors duration-state-change ease-state-change cursor-pointer"
                  >
                    <span className="font-label text-label-lg">{copy.submitButton}</span>
                  </button>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {copy.submitHint}
                  </span>
                </div>

                {submitted ? (
                  <div
                    role="status"
                    className="bg-light-secondary-container text-light-on-secondary-container border border-light-primary rounded-sm p-gutter-md flex items-start gap-gutter-sm"
                  >
                    <span
                      className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                      aria-hidden="true"
                    >
                      verified
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-md text-light-on-surface">
                        {copy.successTitle}
                      </span>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {copy.successNote}
                      </p>
                    </div>
                  </div>
                ) : null}
              </fieldset>
            </form>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-light-on-surface border-b border-light-outline-variant pb-gutter-sm">
                {copy.scheduleTitle}
              </h2>
              <div className="flex flex-col gap-gutter-sm">
                {copy.waves.map((wave) => (
                  <div
                    key={wave.badge}
                    className={`rounded-sm p-gutter-md flex flex-col gap-gutter-xs border ${
                      wave.active
                        ? "bg-light-secondary-container/50 border-light-primary/30"
                        : "bg-light-surface border-light-outline-variant"
                    }`}
                  >
                    <span
                      className={`font-label text-label-sm uppercase ${
                        wave.active ? "text-light-primary" : "text-light-on-surface-variant"
                      }`}
                    >
                      {wave.badge}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      {wave.dates}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {wave.exam}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-light-on-surface border-b border-light-outline-variant pb-gutter-sm">
                {copy.feesTitle}
              </h2>
              <ul className="divide-y divide-light-outline-variant">
                {copy.fees.map((fee) => (
                  <li
                    key={fee.label}
                    className="py-gutter-sm flex items-center justify-between gap-gutter-sm"
                  >
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {fee.label}
                    </span>
                    <span
                      className={
                        fee.highlight
                          ? "font-label text-label-md text-light-primary"
                          : "font-mono text-mono-sm text-light-on-surface tabular-nums"
                      }
                    >
                      {fee.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary-deep text-light-on-primary rounded-md p-gutter-lg flex flex-col gap-gutter-sm border-t-4 border-accent-gold">
              <h2 className="font-title text-title-lg text-light-on-primary">{copy.helpTitle}</h2>
              <p className="font-body text-body-sm text-light-secondary-container">
                {copy.helpDesc}
              </p>
              <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                <span className="font-body text-body-sm text-accent-gold tabular-nums">
                  {copy.helpPhone}
                </span>
                <span className="font-body text-body-sm text-light-on-primary">
                  {copy.helpEmail}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
