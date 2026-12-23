import type { Metadata } from "next";
import { dictionaries, isLocale, locales } from "@/i18n/config";
import "../globals.css";

export const metadata: Metadata = {
  title: dictionaries.tet.name,
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const language = isLocale(locale) ? locale : "tet";
  const text = dictionaries[language];
  return (
    <html lang={language}>
      <body>
        <p lang="id" className="prototype-label px-6 py-3 text-center text-sm">
          {text.prototypeLabel}
        </p>
        <p className="px-6 pt-3 text-center text-sm">{text.prototypeTranslation}</p>
        {children}
      </body>
    </html>
  );
}
