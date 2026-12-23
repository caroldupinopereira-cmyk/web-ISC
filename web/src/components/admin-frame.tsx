import Link from "next/link";
import { dictionaries, locales, type Locale } from "@/i18n/config";

export function AdminFrame({ locale, login = false, children }: {
  locale: Locale; login?: boolean; children: React.ReactNode;
}) {
  const text = dictionaries[locale];
  return <main id="main-content" className="site-container page-content">
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <Link href={`/${locale}`} className="inline-link inline-flex min-h-11 items-center">{text.admin.backHome}</Link>
      <nav aria-label={text.languageLabel} className="language-menu">
        {locales.map((language) => <a key={language} href={`/${language}/admin${login ? "/login" : ""}`} lang={language}
          hrefLang={language} aria-current={language === locale ? "true" : undefined} className="language-option">
          {language === "tet" ? text.tetName : text.ptName}
        </a>)}
      </nav>
    </div>
    <div className={`content-card mx-auto ${login ? "max-w-xl" : "max-w-5xl"}`}>{children}</div>
    <p className="mx-auto mt-6 max-w-xl text-sm leading-6">{text.draftNotice}</p>
  </main>;
}
