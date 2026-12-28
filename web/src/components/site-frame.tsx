import Image from "next/image";
import Link from "next/link";
import { dictionaries, locales, type Locale } from "@/i18n/config";
import { navigation, type Section } from "@/i18n/navigation";

export function SiteFrame({ locale, section = "", detailSlug, detailLocales, hero, children }: {
  locale: Locale;
  section?: Section | "";
  detailSlug?: string;
  detailLocales?: readonly Locale[];
  hero?: React.ReactNode;
  children: React.ReactNode;
}) {
  const text = dictionaries[locale];
  return (
    <>
      <a className="skip-link" href="#main-content">{text.skipLink}</a>
      <header className="site-header">
        <div className="utility-bar">
          <div className="site-container utility-bar-inner">
            <nav aria-label={text.languageLabel} className="language-menu">
              <span className="text-xs font-medium text-slate-300">{text.languageLabel}:</span>
              {locales.map((language) => (
                <a key={language} href={`/${language}${section ? `/${section}` : ""}${detailSlug && (!detailLocales || detailLocales.includes(language)) ? `/${detailSlug}` : ""}`}
                  lang={language} hrefLang={language}
                  aria-current={locale === language ? "true" : undefined}
                  className="utility-lang-btn">
                  {language === "tet" ? text.tetName : text.ptName}
                </a>
              ))}
            </nav>
            <div className="hidden items-center gap-4 text-xs text-slate-300 sm:flex">
              <Link href={`/${locale}/profil`} className="hover:text-white">{text.profile}</Link>
              <Link href={`/${locale}/program-studi`} className="hover:text-white">{text.programs}</Link>
              <Link href={`/${locale}/pendaftaran`} className="hover:text-white">{text.admissions}</Link>
              <Link href={`/${locale}/admin/login`} prefetch={false} className="hover:text-amber-300">{text.admin.loginTitle}</Link>
            </div>
          </div>
        </div>
        <div className="main-nav-bar">
          <div className="site-container main-nav-inner">
            <Link href={`/${locale}`} className="brand">
              <Image
                src="/images/isc-logo.jpg"
                alt={text.images.logoAlt}
                width={48}
                height={48}
                priority
                className="brand-mark rounded-full border-2 border-white/80 bg-white object-contain p-0.5 shadow-sm"
              />
              <span>
                <span className="brand-title uppercase tracking-wide">{text.name}</span>
                <span className="brand-location">{text.location}</span>
              </span>
            </Link>
            <nav aria-label={text.navigationLabel} className="primary-navigation">
              {navigation.map((item) => (
                <Link key={item.key} href={`/${locale}${item.path ? `/${item.path}` : ""}`}
                  aria-current={section === item.path ? "page" : undefined}>
                  {text[item.key]}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>
      {hero}
      <main id="main-content" tabIndex={-1} className="site-container page-content">{children}</main>
      <footer className="site-footer">
        <div className="site-container footer-grid">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/isc-logo.jpg"
                alt={text.images.logoAlt}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border border-white/20 bg-white object-contain p-0.5"
              />
              <div>
                <p className="text-lg font-bold text-white">{text.name}</p>
                <p className="text-sm text-slate-300">{text.location} · <span lang="pt" className="italic">{text.content.motto}</span></p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-300">{text.footerNote}</p>
            <p className="mt-2 text-xs leading-5 text-slate-400">{text.draftNotice}</p>
          </div>
          <div>
            <h2 className="footer-heading">{text.footer.quickLinksTitle}</h2>
            <ul className="space-y-1 text-sm">
              {navigation.map((item) => (
                <li key={item.key}>
                  <Link href={`/${locale}${item.path ? `/${item.path}` : ""}`} className="footer-link">
                    {text[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer-heading">{text.footer.infoTitle}</h2>
            <p className="text-sm leading-6 text-slate-300">{text.footer.contactLabel}</p>
            <Link href={`/${locale}/admin/login`} prefetch={false} className="footer-link mt-4 text-sm font-medium underline underline-offset-4">
              {text.admin.loginTitle}
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
