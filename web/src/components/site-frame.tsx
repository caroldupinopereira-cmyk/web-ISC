import Image from "next/image";
import Link from "next/link";
import { dictionaries, locales, type Locale } from "@/i18n/config";
import { navigation, type Section } from "@/i18n/navigation";
import { NavMenu } from "./nav-menu";

export function SiteFrame({ locale, section = "", detailSlug, detailLocales, hero, children }: {
  locale: Locale; section?: Section | ""; detailSlug?: string;
  detailLocales?: readonly Locale[]; hero?: React.ReactNode; children: React.ReactNode;
}) {
  const text = dictionaries[locale];
  const ui = text.stitch;
  const columns = [{ title: text.navigationLabel, links: navigation.map(item => ({
    label: text[item.key], href: `/${locale}${item.path ? `/${item.path}` : ""}`,
  })) }];
  return <>
    <a className="skip-link" href="#main-content">{text.skipLink}</a>
    <header className="stitch-header">
      <div className="stitch-utility"><div className="site-container stitch-row">
        <p>{ui.welcomeLine}</p>
        <nav className="language-menu" aria-label={text.languageLabel}>
          {locales.map(language => <Link key={language} lang={language} hrefLang={language}
            aria-current={locale === language ? "true" : undefined}
            href={`/${language}${section ? `/${section}` : ""}${detailSlug && (!detailLocales || detailLocales.includes(language)) ? `/${detailSlug}` : ""}`}>
            {language === "tet" ? text.tetName : text.ptName}
          </Link>)}
        </nav>
      </div></div>
      <div className="site-container stitch-identity">
        <Link href={`/${locale}`} className="stitch-brand">
          <Image src="/images/isc-logo.jpg" alt={text.images.logoAlt} width={60} height={60} className="object-contain" />
          <span><strong>{text.name}</strong><small lang="pt">{text.content.motto}</small></span>
        </Link>
        <div className="stitch-contact-strip">
          {ui.contacts.map((contact, index) => <div key={contact.label} className="stitch-contact">
            <span className="stitch-contact-icon" aria-hidden="true">{["☎", "✉", "⌖"][index]}</span>
            <span><strong>{contact.label}</strong><small>{contact.value}</small></span>
          </div>)}
        </div>
      </div>
      <div className="stitch-nav"><div className="site-container stitch-nav-inner">
        <nav className="stitch-desktop-nav" aria-label={text.navigationLabel}>
          {navigation.map(item => <Link key={item.key} href={`/${locale}${item.path ? `/${item.path}` : ""}`}
            aria-current={section === item.path ? "page" : undefined}>{text[item.key]}</Link>)}
          <a href={`/${locale}#contact`}>{ui.contactTitle}</a>
        </nav>
        <div className="stitch-mobile-menu"><NavMenu locale={locale} openLabel={text.menu.open} closeLabel={text.menu.close} columns={columns} /></div>
      </div></div>
    </header>
    {hero}
    <main id="main-content" tabIndex={-1} className={`site-container page-content${hero ? " stitch-home-content" : ""}`}>{children}</main>
    <footer id="contact" className="stitch-footer"><div className="site-container stitch-footer-inner">
      <div className="stitch-footer-brand"><Image src="/images/isc-logo.jpg" alt={text.images.logoAlt} width={44} height={44} className="bg-white object-contain" />
        <div><strong>{text.name} (ISC)</strong><p>{text.location} · {ui.contactPending}</p></div>
      </div>
      <div><p>{text.prototypeTranslation}</p><Link href={`/${locale}/admin/login`} prefetch={false}>{text.admin.loginTitle}</Link></div>
    </div><p className="site-container stitch-footer-note">{text.draftNotice}</p></footer>
  </>;
}
