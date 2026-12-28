import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { StitchHeader } from "@/components/stitch-header";
import { dictionaries, type Locale } from "@/i18n/config";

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
      <StitchHeader
        locale={locale}
        active={active}
        langPath={langPath}
        topTagline={copy[0]}
        languageLabel={dictionary.languageLabel}
        tetName={dictionary.tetName}
        ptName={dictionary.ptName}
        brandName={copy[1]}
        logoAlt={copy[114]}
        navLabel={copy[115]}
        callLabel={copy[3]}
        callValue={copy[4]}
        mailLabel={copy[5]}
        mailValue={copy[6]}
        locationLabel={copy[7]}
        locationValue={copy[8]}
        iconLabels={[copy[110], copy[111], copy[112], copy[113]]}
        items={items}
        megaMenu={dictionary.megaMenu}
      />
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
