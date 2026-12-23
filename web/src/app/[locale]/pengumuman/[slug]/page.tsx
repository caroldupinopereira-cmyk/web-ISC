import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostsPage, type ContentParams } from "@/components/posts-pages";
import { dictionaries, isLocale } from "@/i18n/config";
import { getPosts } from "@/lib/posts";

export function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return [];
  return dictionaries[params.locale].announcements.items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ContentParams): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !slug) notFound();
  const result = await getPosts(locale, "announcements", slug);
  if (result.source !== "error" && !result.posts.length) notFound();
  const title = result.posts[0]?.title ?? dictionaries[locale].announcements.heading;
  return { title: `${title} | ${dictionaries[locale].name}`, robots: { index: false, follow: false } };
}

export default function Page({ params }: ContentParams) {
  return <PostsPage params={params} collection="announcements" detail />;
}
