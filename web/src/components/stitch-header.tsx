"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { locales, type Locale } from "@/i18n/config";

export type HeaderNavItem = {
  key: string;
  text: string;
  href: string;
  active: string;
};

export type MegaMenuCopy = {
  toggleOpen: string;
  toggleClose: string;
  mobileLabel: string;
  columns: readonly {
    title: string;
    links: readonly { label: string; path: string }[];
  }[];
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
  megaMenu,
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
  megaMenu: MegaMenuCopy;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);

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
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          event.preventDefault();
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "shadow-[0_4px_30px_-5px_rgba(0,0,0,0.22)]" : ""
      }`}
    >
      <div className="bg-primary-deep text-light-on-primary transition-all duration-300">
        <div
          className={`max-w-7xl mx-auto px-page-margin flex flex-wrap items-center justify-between gap-gutter-md transition-all duration-300 ${
            scrolled ? "py-gutter-xs" : "py-gutter-sm"
          }`}
        >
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
            <Link
              href={`/${locale}/portal`}
              aria-label={iconLabels[0]}
              className="text-light-on-primary hover:text-accent-gold transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                school
              </span>
            </Link>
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
        </div>

        <nav
          aria-label={navLabel}
          className="bg-light-primary text-light-on-primary border-b-2 border-accent-gold"
        >
          <div className="max-w-7xl mx-auto px-page-margin flex items-center justify-between gap-gutter-sm">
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

            <span className="md:hidden font-label text-label-md uppercase tracking-wide py-gutter-sm">
              {megaMenu.mobileLabel}
            </span>

            <button
              ref={menuButton}
              type="button"
              aria-label={menuOpen ? megaMenu.toggleClose : megaMenu.toggleOpen}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="my-1.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/70 bg-primary-deep/40 text-light-on-primary transition hover:border-accent-gold hover:bg-primary-deep cursor-pointer"
            >
              {menuOpen ? (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        <div
          id={menuId}
          inert={!menuOpen}
          aria-hidden={!menuOpen}
          className={`bg-primary-deep text-light-on-primary overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-[540px] border-b-2 border-accent-gold opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl grid grid-cols-2 md:grid-cols-4 gap-gutter-xl">
            {megaMenu.columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-gutter-sm">
                <h2 className="font-label text-label-md text-accent-gold uppercase tracking-wide">
                  {column.title}
                </h2>
                <ul className="flex flex-col gap-gutter-xs">
                  {column.links.map((link) => {
                    const href = link.path.startsWith("#") ? link.path : `/${locale}${link.path}`;
                    return (
                      <li key={`${column.title}-${link.label}`}>
                        <Link
                          href={href}
                          tabIndex={menuOpen ? undefined : -1}
                          onClick={() => setMenuOpen(false)}
                          className="inline-block py-0.5 font-body text-body-sm text-light-on-primary/90 hover:text-accent-gold hover:underline"
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </header>
    </div>
  );
}
