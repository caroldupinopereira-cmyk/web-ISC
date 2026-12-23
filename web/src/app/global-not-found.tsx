import type { Metadata } from "next";
import Link from "next/link";
import text from "@/i18n/tet.json";
import "./globals.css";

export const metadata: Metadata = {
  title: text.name,
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="tet">
      <body>
        <p lang="id" className="prototype-label px-6 py-3 text-center text-sm">{text.prototypeLabel}</p>
        <main className="mx-auto max-w-3xl px-6 py-16">
          <h1 className="text-3xl font-semibold">404</h1>
          <Link href="/tet" lang="tet" className="language-option mt-6 inline-block rounded-lg px-4 py-2">{text.tetName}</Link>
          <Link href="/pt" lang="pt" className="language-option mt-6 ml-3 inline-block rounded-lg px-4 py-2">{text.ptName}</Link>
        </main>
      </body>
    </html>
  );
}
