import Image from "next/image";

type PortalCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  description: string;
  brandCaption: string;
  logoAlt: string;
  imageAlt: string;
  modulesLabel: string;
  comingSoon: string;
  modules: readonly { id: string; title: string; description: string; icon: string }[];
};

export function CampusPortal({ copy, brand }: { copy: PortalCopy; brand: string }) {
  return <main id="main-content" tabIndex={-1} className="flex-1 bg-light-surface py-section">
    <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-lg">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-primary uppercase tracking-wider">{copy.eyebrow}</span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">{copy.title}</h1>
        </div>
        <p className="font-body text-body-sm text-light-on-surface-variant max-w-md text-pretty">{copy.intro}</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between shadow-sm">
          <div className="p-gutter-xl flex flex-col items-center justify-center gap-gutter-lg flex-1">
            <Image src="/images/stitch/logo.webp" alt={copy.logoAlt} width={253} height={240} sizes="110px" className="h-24 w-auto object-contain" />
            <div className="w-full rounded-sm overflow-hidden border border-light-outline-variant">
              <Image src="/images/stitch/image-1.webp" alt={copy.imageAlt} width={1344} height={768} sizes="(max-width: 1024px) 100vw, 350px" className="w-full h-44 object-cover" />
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant text-center text-pretty">{copy.description}</p>
          </div>
          <div className="bg-light-secondary-container/70 border-t-4 border-accent-gold px-gutter-lg py-gutter-lg text-center flex flex-col gap-gutter-xs">
            <span className="font-headline text-title-md text-primary-deep uppercase tracking-wide">{brand}</span>
            <span className="font-label text-label-sm text-light-on-secondary-container uppercase tracking-wider">{copy.brandCaption}</span>
          </div>
        </aside>
        <section aria-label={copy.modulesLabel} className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-md">
          {copy.modules.map(module => <article key={module.id}
            aria-labelledby={`portal-module-${module.id}`}
            className="h-full bg-light-surface-container-lowest/80 border border-light-outline-variant rounded-md p-gutter-lg flex flex-col items-center justify-center gap-gutter-sm text-center">
            <div className="flex items-center justify-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-sm bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant flex items-center justify-center shrink-0">
                <span aria-hidden="true" className="material-symbols-outlined text-title-lg">{module.icon}</span>
              </span>
              <h2 id={`portal-module-${module.id}`} className="font-headline text-title-md text-light-on-surface">{module.title}</h2>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">{module.description}</p>
            <span className="font-label text-label-sm bg-light-surface-container-low text-light-on-surface-variant px-gutter-sm py-gutter-xs rounded-full">{copy.comingSoon}</span>
          </article>)}
        </section>
      </div>
    </div>
  </main>;
}
