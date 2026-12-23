import Link from "next/link";
import { dictionaries, locales, type Locale } from "@/i18n/config";
import { navigation, type Section } from "@/i18n/navigation";

export function SiteFrame({ locale, section = "", detailSlug, detailLocales, children }: {
  locale: Locale;
  section?: Section | "";
  detailSlug?: string;
  detailLocales?: readonly Locale[];
  children: React.ReactNode;
}) {
  const text = dictionaries[locale];
  return (
    <>
      <a className="skip-link" href="#main-content">{text.skipLink}</a>
      <header className="site-header">
        <div className="site-container header-content">
          <Link href={`/${locale}`} className="brand">{text.name}<span>{text.location}</span></Link>
          <nav aria-label={text.languageLabel} className="language-menu">
            <span>{text.languageLabel}</span>
            {locales.map((language) => (
              <a key={language} href={`/${language}${section ? `/${section}` : ""}${detailSlug && (!detailLocales || detailLocales.includes(language)) ? `/${detailSlug}` : ""}`}
                lang={language} hrefLang={language}
                aria-current={locale === language ? "true" : undefined}
                className="language-option">
                {language === "tet" ? text.tetName : text.ptName}
              </a>
            ))}
          </nav>
        </div>
        <nav aria-label={text.navigationLabel} className="site-container primary-navigation">
          {navigation.map((item) => (
            <Link key={item.key} href={`/${locale}${item.path ? `/${item.path}` : ""}`}
              aria-current={section === item.path ? "page" : undefined}>
              {text[item.key]}
            </Link>
          ))}
        </nav>
      </header>
      <main id="main-content" tabIndex={-1} className="site-container page-content">{children}</main>
      <footer className="site-footer">
        <div className="site-container">
          <p className="font-semibold">{text.name}</p>
          <p className="mt-2">{text.footerNote}</p>
          <p className="mt-3 text-sm">{text.draftNotice}</p>
          <Link href={`/${locale}/admin/login`} prefetch={false} className="mt-4 inline-flex min-h-11 items-center text-sm underline underline-offset-4">{text.admin.loginTitle}</Link>
        </div>
      </footer>
    </>
  );
}
