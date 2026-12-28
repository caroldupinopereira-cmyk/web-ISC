"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { locales, type Locale } from "@/i18n/config";

export type HeaderNavItem = {
  key: string;
  text: string;
  href: string;
  active: string;
};

export function StitchHeader({
  locale,
  active,
  langPath,
  topTagline,
  languageLabel,
  tetName,
  ptName,
  brandName,
  logoAlt,
  navLabel,
  callLabel,
  callValue,
  mailLabel,
  mailValue,
  locationLabel,
  locationValue,
  iconLabels,
  items,
}: {
  locale: Locale;
  active: string;
  langPath: string;
  topTagline: string;
  languageLabel: string;
  tetName: string;
  ptName: string;
  brandName: string;
  logoAlt: string;
  navLabel: string;
  callLabel: string;
  callValue: string;
  mailLabel: string;
  mailValue: string;
  locationLabel: string;
  locationValue: string;
  iconLabels: readonly [string, string, string, string];
  items: readonly HeaderNavItem[];
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "shadow-[0_4px_30px_-5px_rgba(0,0,0,0.22)]" : ""
      }`}
    >
      <div
        className={`bg-primary-deep text-light-on-primary transition-all duration-300 overflow-hidden ${
          scrolled ? "max-h-0 opacity-0" : "max-h-32 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-page-margin py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-light-on-primary">{topTagline}</p>
          <nav aria-label={languageLabel} className="exact-language-switch">
            {locales.map((language) => (
              <Link
                key={language}
                href={`/${language}${langPath}`}
                lang={language}
                hrefLang={language}
                aria-current={language === locale ? "true" : undefined}
              >
                {language === "tet" ? tetName : ptName}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-gutter-md">
            <a
              href="#portal-development"
              aria-label={iconLabels[0]}
              className="text-light-on-primary hover:text-accent-gold transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                school
              </span>
            </a>
            <Link
              href={`/${locale}/pengumuman`}
              aria-label={iconLabels[1]}
              className="text-light-on-primary hover:text-accent-gold transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                calendar_month
              </span>
            </Link>
            <Link
              href={`/${locale}/berita`}
              aria-label={iconLabels[2]}
              className="text-light-on-primary hover:text-accent-gold transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                menu_book
              </span>
            </Link>
            <Link
              href={`/${locale}/kontak`}
              aria-label={iconLabels[3]}
              className="text-light-on-primary hover:text-accent-gold transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                public
              </span>
            </Link>
          </div>
        </div>
      </div>

      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant transition-all duration-300">
        <div
          className={`max-w-7xl mx-auto px-page-margin flex items-center justify-between gap-gutter-lg transition-all duration-300 ${
            scrolled ? "py-gutter-xs" : "py-gutter-md"
          }`}
        >
          <Link href={`/${locale}`} className="flex items-center gap-gutter-md shrink-0">
            <Image
              src="/images/stitch/logo.webp"
              alt={logoAlt}
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? "h-10" : "h-14"
              }`}
              width={253}
              height={240}
              sizes="60px"
            />
            <div className="flex flex-col">
              <span
                className={`font-headline text-light-on-surface leading-tight transition-all duration-300 ${
                  scrolled ? "text-title-md" : "text-title-lg"
                }`}
              >
                {brandName}
              </span>
            </div>
          </Link>

          <div className="hidden lg:grid grid-cols-3 gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-secondary-container/40 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
                  call
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface uppercase">
                  {callLabel}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {callValue}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-secondary-container/40 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
                  mail
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface uppercase">
                  {mailLabel}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {mailValue}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-secondary-container/40 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
                  location_on
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface uppercase">
                  {locationLabel}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {locationValue}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label={navLabel}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden w-11 h-11 rounded-full bg-light-primary text-light-on-primary flex flex-col items-center justify-center gap-1.5 shrink-0 transition-colors hover:bg-primary-deep cursor-pointer"
          >
            <span
              className={`block h-0.5 bg-current transition-all duration-300 ${
                menuOpen ? "w-5 translate-y-2 rotate-45" : "w-6"
              }`}
            />
            <span
              className={`block h-0.5 bg-current transition-all duration-300 ${
                menuOpen ? "w-0 opacity-0 scale-0" : "w-4"
              }`}
            />
            <span
              className={`block h-0.5 bg-current transition-all duration-300 ${
                menuOpen ? "w-5 -translate-y-2 -rotate-45" : "w-3"
              }`}
            />
          </button>
        </div>

        <nav
          aria-label={navLabel}
          className="bg-light-primary text-light-on-primary border-b-2 border-accent-gold"
        >
          <div className="max-w-7xl mx-auto px-page-margin">
            <ul className="hidden md:flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm">
              {items.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={active === item.active ? "page" : undefined}
                    className={`inline-flex items-center px-gutter-md transition-all duration-300 ${
                      scrolled ? "py-gutter-sm" : "py-gutter-md"
                    } ${
                      active === item.active
                        ? "bg-primary-deep text-accent-gold"
                        : "text-light-on-primary hover:bg-light-primary-container"
                    }`}
                  >
                    <span className="font-label text-label-md uppercase tracking-wide">
                      {item.text}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div
              className={`md:hidden overflow-hidden transition-all duration-300 ${
                menuOpen ? "max-h-[420px] py-gutter-sm opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <ul className="grid grid-cols-2 gap-gutter-xs">
                {items.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      aria-current={active === item.active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center px-gutter-sm py-gutter-sm rounded-sm transition-colors ${
                        active === item.active
                          ? "bg-primary-deep text-accent-gold"
                          : "text-light-on-primary hover:bg-light-primary-container"
                      }`}
                    >
                      <span className="font-label text-label-sm uppercase tracking-wide">
                        {item.text}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
}
