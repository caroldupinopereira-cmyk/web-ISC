import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dictionaries, isLocale } from "@/i18n/config";
import { StitchPublicFrame } from "@/components/stitch-public-frame";
import { DemoAdmissionForm } from "@/components/demo-admission-form";

// Layout and demo copy follow the user-supplied Stitch homepage export.
// Copy indices correspond to files/stitch-home-source.json; translations live in i18n.
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = dictionaries[locale].homeDesign;
  const copy = text.copy;
  return <StitchPublicFrame locale={locale} active="home">
    <main className="flex-1" id="main-content" tabIndex={-1}>
      <section className="relative overflow-hidden bg-primary-deep">
        <Image src="/images/stitch/image-1.webp" alt={copy[116]} className="absolute inset-0 w-full h-full object-cover" fill preload sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-deep/90 via-primary-deep/75 to-light-scrim/50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-page-margin pt-section pb-gutter-xl flex flex-col justify-between gap-section">
          <div className="max-w-2xl flex flex-col items-start gap-gutter-md pt-gutter-lg">
            <span className="font-label text-label-lg text-accent-gold uppercase tracking-wider">{copy[17]}</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary uppercase text-balance">{copy[18]}</h1>
            <p className="font-body text-body-lg text-light-secondary-container max-w-prose text-pretty">{copy[19]}</p>
            <Link className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold active:opacity-90 px-gutter-lg py-gutter-sm rounded-sm border border-accent-gold/50 transition-colors duration-state-change ease-state-change" href={`/${locale}/profil`}>
              <span className="font-label text-label-lg uppercase">{copy[20]}</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">arrow_right</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-lg">
            <a href="#program" className="bg-primary-deep/85 hover:bg-primary-deep border-t-2 border-accent-gold p-gutter-lg flex items-center gap-gutter-md transition-colors duration-state-change ease-state-change">
              <span className="material-symbols-outlined text-headline-lg text-accent-gold shrink-0" aria-hidden="true">business_center</span>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-light-on-primary uppercase">{copy[21]}</h2>
                <span className="font-body text-body-sm text-light-secondary-container inline-flex items-center gap-gutter-xs">
                  {copy[22]}
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
                </span>
              </div>
            </a>
            <a href="#program" className="bg-primary-deep/85 hover:bg-primary-deep border-t-2 border-accent-gold p-gutter-lg flex items-center gap-gutter-md transition-colors duration-state-change ease-state-change">
              <span className="material-symbols-outlined text-headline-lg text-accent-gold shrink-0" aria-hidden="true">flight_takeoff</span>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-light-on-primary uppercase">{copy[23]}</h2>
                <span className="font-body text-body-sm text-light-secondary-container inline-flex items-center gap-gutter-xs">
                  {copy[22]}
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
                </span>
              </div>
            </a>
            <a href="#program" className="bg-primary-deep/85 hover:bg-primary-deep border-t-2 border-accent-gold p-gutter-lg flex items-center gap-gutter-md transition-colors duration-state-change ease-state-change">
              <span className="material-symbols-outlined text-headline-lg text-accent-gold shrink-0" aria-hidden="true">computer</span>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-light-on-primary uppercase">{copy[24]}</h2>
                <span className="font-body text-body-sm text-light-secondary-container inline-flex items-center gap-gutter-xs">
                  {copy[22]}
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>
      <section id="fakultas" className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl" id="program">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wide">{copy[25]}</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">{copy[26]}</h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">{copy[27]}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <a href="#pendaftaran" className="h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change">
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded-sm bg-light-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">menu_book</span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{copy[28]}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">{copy[29]}</p>
              </div>
              <span className="font-label text-label-sm text-light-primary uppercase">{copy[30]}</span>
            </a>
            <a href="#pendaftaran" className="h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change">
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded-sm bg-light-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">account_balance</span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{copy[31]}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">{copy[32]}</p>
              </div>
              <span className="font-label text-label-sm text-light-primary uppercase">{copy[33]}</span>
            </a>
            <a href="#pendaftaran" className="h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change">
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded-sm bg-light-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">medical_services</span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{copy[34]}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">{copy[35]}</p>
              </div>
              <span className="font-label text-label-sm text-light-primary uppercase">{copy[33]}</span>
            </a>
            <a href="#pendaftaran" className="h-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change">
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded-sm bg-light-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">lan</span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{copy[36]}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">{copy[37]}</p>
              </div>
              <span className="font-label text-label-sm text-light-primary uppercase">{copy[38]}</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
              <div className="flex flex-col">
                <Image src="/images/stitch/image-2.webp" alt={copy[117]} className="w-full h-52 object-cover" width={1344} height={768} sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <header>
                    <h3 className="font-title text-title-lg text-light-on-surface">{copy[39]}</h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{copy[40]}</p>
                </div>
              </div>
              <footer className="px-gutter-lg pb-gutter-lg">
                <Link className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary px-gutter-md py-gutter-sm rounded-sm transition-colors duration-state-change ease-state-change" href={`/${locale}/program-studi`}>
                  <span className="font-label text-label-md">{copy[41]}</span>
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">chevron_right</span>
                </Link>
              </footer>
            </article>
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
              <div className="flex flex-col">
                <Image src="/images/stitch/image-3.webp" alt={copy[118]} className="w-full h-52 object-cover" width={1344} height={768} sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <header>
                    <h3 className="font-title text-title-lg text-light-on-surface">{copy[42]}</h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{copy[43]}</p>
                </div>
              </div>
              <footer className="px-gutter-lg pb-gutter-lg">
                <Link className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary px-gutter-md py-gutter-sm rounded-sm transition-colors duration-state-change ease-state-change" href={`/${locale}/program-studi`}>
                  <span className="font-label text-label-md">{copy[41]}</span>
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">chevron_right</span>
                </Link>
              </footer>
            </article>
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
              <div className="flex flex-col">
                <Image src="/images/stitch/image-4.webp" alt={copy[119]} className="w-full h-52 object-cover" width={1344} height={768} sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <header>
                    <h3 className="font-title text-title-lg text-light-on-surface">{copy[44]}</h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{copy[45]}</p>
                </div>
              </div>
              <footer className="px-gutter-lg pb-gutter-lg">
                <Link className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary px-gutter-md py-gutter-sm rounded-sm transition-colors duration-state-change ease-state-change" href={`/${locale}/program-studi`}>
                  <span className="font-label text-label-md">{copy[41]}</span>
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">chevron_right</span>
                </Link>
              </footer>
            </article>
          </div>
        </div>
      </section>
      <section id="pendaftaran" className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wide">{copy[46]}</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">{copy[47]}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">{copy[48]}</p>
            </div>
            <div className="flex flex-col gap-gutter-md">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md">
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">1</span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">{copy[49]}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{copy[50]}</p>
                </div>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md">
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">2</span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">{copy[51]}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{copy[52]}</p>
                </div>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md">
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">3</span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">{copy[53]}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{copy[54]}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="bg-light-secondary-container/50 border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary uppercase">{copy[55]}</span>
                <span className="font-title text-title-md text-light-on-surface tabular-nums">{copy[56]}</span>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">{copy[57]}</span>
                <span className="font-title text-title-md text-light-on-surface tabular-nums">{copy[58]}</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
              <h3 className="font-headline text-headline-md text-light-on-surface">{copy[59]}</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">{copy[60]}</p>
            </div>
            <DemoAdmissionForm id="admission-form" className="flex flex-col gap-gutter-md" note={text.formNote} success={copy[68]}>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="nama-lengkap" className="font-label text-label-md text-light-on-surface">{copy[61]}</label>
                <input id="nama-lengkap" type="text" required placeholder={copy[120]} className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="email-daftar" className="font-label text-label-md text-light-on-surface">{copy[62]}</label>
                  <input id="email-daftar" type="email" required placeholder={copy[121]} className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary" />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="telepon-daftar" className="font-label text-label-md text-light-on-surface">{copy[63]}</label>
                  <input id="telepon-daftar" type="tel" required placeholder={copy[122]} className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary tabular-nums" />
                </div>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="pilihan-fakultas" className="font-label text-label-md text-light-on-surface">{copy[64]}</label>
                <select id="pilihan-fakultas" className="w-full rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary">
                  <option value={copy[28]}>{copy[28]}</option>
                  <option value={copy[65]}>{copy[65]}</option>
                  <option value={copy[34]}>{copy[34]}</option>
                  <option value={copy[36]}>{copy[36]}</option>
                </select>
              </div>
              <div className="pt-gutter-xs flex flex-wrap items-center justify-between gap-gutter-md">
                <button type="submit" className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary active:opacity-90 px-gutter-lg py-gutter-sm rounded-sm transition-colors duration-state-change ease-state-change">
                  <span className="font-label text-label-lg">{copy[66]}</span>
                </button>
                <span className="font-body text-body-sm text-light-on-surface-variant">{copy[67]}</span>
              </div>
            </DemoAdmissionForm>
          </div>
        </div>
      </section>
      <section id="kegiatan" className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wide">{copy[69]}</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">{copy[70]}</h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">{copy[71]}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
              <Image src="/images/stitch/image-5.webp" alt={copy[123]} className="w-full h-48 object-cover" width={1344} height={768} sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-label text-label-sm bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-gutter-xs rounded-sm tabular-nums">{copy[72]}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">{copy[73]}</span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">{copy[74]}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{copy[75]}</p>
              </div>
            </article>
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
              <Image src="/images/stitch/graduation.webp" alt={copy[124]} className="w-full h-48 object-cover" width={1344} height={768} sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-label text-label-sm bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-gutter-xs rounded-sm tabular-nums">{copy[76]}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">{copy[77]}</span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">{copy[78]}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{copy[79]}</p>
              </div>
            </article>
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
              <Image src="/images/stitch/image-2.webp" alt={copy[125]} className="w-full h-48 object-cover" width={1344} height={768} sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-label text-label-sm bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-gutter-xs rounded-sm tabular-nums">{copy[80]}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">{copy[81]}</span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">{copy[82]}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{copy[83]}</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="py-section bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div id="pengumuman" className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wide">{copy[84]}</span>
              <h2 className="font-headline text-headline-md text-light-on-surface">{copy[85]}</h2>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <a href="#pengumuman" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-md p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-state-change ease-state-change">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase">{copy[86]}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{copy[87]}</span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{copy[88]}</h3>
              </a>
              <a href="#pengumuman" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-md p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-state-change ease-state-change">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase">{copy[89]}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{copy[90]}</span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{copy[91]}</h3>
              </a>
              <a href="#pengumuman" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-md p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-state-change ease-state-change">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase">{copy[92]}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{copy[93]}</span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{copy[94]}</h3>
              </a>
              <a href="#pengumuman" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-md p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-state-change ease-state-change">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase">{copy[95]}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{copy[96]}</span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{copy[97]}</h3>
              </a>
            </div>
          </div>
          <div id="berita" className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wide">{copy[98]}</span>
              <h2 className="font-headline text-headline-md text-light-on-surface">{copy[99]}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
                <div className="flex flex-col">
                  <Image src="/images/stitch/image-6.webp" alt={copy[126]} className="w-full h-44 object-cover" width={1344} height={768} sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                    <span className="font-body text-body-sm text-light-primary tabular-nums">{copy[100]}</span>
                    <h3 className="font-title text-title-lg text-light-on-surface">{copy[101]}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{copy[102]}</p>
                  </div>
                </div>
                <footer className="px-gutter-lg pb-gutter-lg">
                  <Link className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary hover:bg-light-primary-container px-gutter-md py-gutter-sm rounded-sm transition-colors duration-state-change ease-state-change" href={`/${locale}/berita`}>
                    <span className="font-label text-label-md">{copy[103]}</span>
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">chevron_right</span>
                  </Link>
                </footer>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
                <div className="flex flex-col">
                  <Image src="/images/stitch/image-4.webp" alt={copy[127]} className="w-full h-44 object-cover" width={1344} height={768} sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                    <span className="font-body text-body-sm text-light-primary tabular-nums">{copy[104]}</span>
                    <h3 className="font-title text-title-lg text-light-on-surface">{copy[105]}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{copy[106]}</p>
                  </div>
                </div>
                <footer className="px-gutter-lg pb-gutter-lg">
                  <Link className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary hover:bg-light-primary-container px-gutter-md py-gutter-sm rounded-sm transition-colors duration-state-change ease-state-change" href={`/${locale}/berita`}>
                    <span className="font-label text-label-md">{copy[103]}</span>
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">chevron_right</span>
                  </Link>
                </footer>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  </StitchPublicFrame>;
}
