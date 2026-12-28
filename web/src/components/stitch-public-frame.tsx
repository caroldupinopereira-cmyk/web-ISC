import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { dictionaries, locales, type Locale } from "@/i18n/config";

export function StitchPublicFrame({ locale, active, sectionPath, children }: {
  locale: Locale;
  active: "home" | "about" | "faculties" | "news" | "announcements" | "activities" | "admissions" | "contact";
  sectionPath?: string;
  children: ReactNode;
}) {
  const dictionary = dictionaries[locale];
  const text = dictionary.homeDesign;
  const copy = text.copy;
  const fallbackPath =
    active === "about" ? "/profil"
      : active === "faculties" ? "/program-studi"
        : active === "news" ? "/berita"
          : active === "announcements" ? "/pengumuman"
            : active === "activities" ? "/kegiatan"
              : active === "admissions" ? "/pendaftaran"
                : active === "contact" ? "/kontak"
                  : "";
  const langPath = sectionPath ?? fallbackPath;
  const items = [
    { key: "home", text: copy[9], href: `/${locale}`, active: "home" },
    { key: "about", text: text.aboutMenu, href: `/${locale}/profil`, active: "about" },
    { key: "faculties", text: copy[10], href: `/${locale}/program-studi`, active: "faculties" },
    { key: "admissions", text: copy[11], href: active === "home" ? `/${locale}#pendaftaran` : `/${locale}/pendaftaran`, active: "admissions" },
    { key: "activities", text: copy[12], href: `/${locale}/kegiatan`, active: "activities" },
    { key: "announcements", text: copy[13], href: `/${locale}/pengumuman`, active: "announcements" },
    { key: "news", text: copy[14], href: `/${locale}/berita`, active: "news" },
    ...(active === "home" ? [{ key: "portal", text: copy[15], href: "#portal-development", active: "portal" }] : []),
    { key: "contact", text: copy[16], href: `/${locale}/kontak`, active: "contact" },
  ];
  return <div className="stitch-exact">
    <a className="skip-link" href="#main-content">{dictionary.skipLink}</a>
    <p className="exact-demo-notice">{text.demoNotice}</p>
    <div className="min-h-[1024px] flex flex-col" id="beranda">
<div className="sticky top-0 z-40 shadow-sm">
<div className="bg-primary-deep text-light-on-primary">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
        <p className="font-body text-body-sm text-light-on-primary">{copy[0]}</p>
<nav aria-label={dictionaries[locale].languageLabel} className="exact-language-switch">{locales.map(language => <Link key={language} href={`/${language}${langPath}`} lang={language} hrefLang={language} aria-current={language === locale ? "true" : undefined}>{language === "tet" ? dictionaries[locale].tetName : dictionaries[locale].ptName}</Link>)}</nav>
        <div className="flex items-center gap-gutter-md">
          <a href="#portal-development" aria-label={copy[110]} className="text-light-on-primary hover:text-accent-gold transition-colors duration-state-change ease-state-change">
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">school</span>
          </a>
          <a href={`/${locale}#pengumuman`} aria-label={copy[111]} className="text-light-on-primary hover:text-accent-gold transition-colors duration-state-change ease-state-change">
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">calendar_month</span>
          </a>
          <a href={`/${locale}#berita`} aria-label={copy[112]} className="text-light-on-primary hover:text-accent-gold transition-colors duration-state-change ease-state-change">
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">menu_book</span>
          </a>
          <a href="#kontak" aria-label={copy[113]} className="text-light-on-primary hover:text-accent-gold transition-colors duration-state-change ease-state-change">
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">public</span>
          </a>
        </div>
      </div>
    </div>
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-lg">
        <a href={`/${locale}`} className="flex items-center gap-gutter-md shrink-0">
          <Image src="/images/stitch/logo.webp" alt={copy[114]} className="h-14 w-auto object-contain" width={253} height={240} sizes="60px" />
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-light-on-surface leading-tight">{copy[1]}</span>
          </div>
        </a>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-secondary-container/40 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">call</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-light-on-surface uppercase">{copy[3]}</span>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{copy[4]}</span>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <div className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-secondary-container/40 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">mail</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-light-on-surface uppercase">{copy[5]}</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">{copy[6]}</span>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <div className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-secondary-container/40 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">location_on</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-light-on-surface uppercase">{copy[7]}</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">{copy[8]}</span>
            </div>
          </div>
        </div>
      </div>
      <nav aria-label={copy[115]} className="bg-light-primary text-light-on-primary border-b-2 border-accent-gold">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-wrap items-center justify-between gap-gutter-md">
          <ul className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm">
            {items.map(item => <li key={item.key}><Link href={item.href}
              aria-current={active === item.active ? "page" : undefined}
              className={`inline-flex items-center px-gutter-md py-gutter-md transition-colors duration-state-change ease-state-change ${active === item.active ? "bg-primary-deep text-accent-gold" : "text-light-on-primary hover:bg-light-primary-container"}`}>
              <span className="font-label text-label-md uppercase tracking-wide">{item.text}</span>
            </Link></li>)}
          </ul>
        </div>
      </nav>
    </header>
</div>
      {children}
    <footer id="kontak" className="bg-primary-deep text-light-on-primary border-t-4 border-accent-gold">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <Image src="/images/stitch/logo.webp" alt={copy[128]} className="h-10 w-auto object-contain bg-light-surface-container-lowest rounded-sm p-gutter-xs" width={253} height={240} sizes="60px" />
          <div className="flex flex-col">
            <span className="font-title text-title-md text-light-on-primary">{copy[107]}</span>
            <span className="font-body text-body-sm text-light-secondary-container">{copy[108]}</span>
          </div>
        </div>
        <p className="font-body text-body-sm text-light-secondary-container tabular-nums">{copy[109]}</p>
      </div>
    </footer>
    </div>
    <aside id="portal-development" className="exact-development" aria-label={text.portalTitle}>
      <div><h2>{text.portalTitle}</h2><p>{dictionary.stitch.inDevelopment}</p><Link href="#beranda">{text.close}</Link></div>
    </aside>
  </div>;
}
