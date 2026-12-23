import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { dictionaries, type Locale } from "@/i18n/config";
import { fetchPosts, readConfig, validSlug, type Collection, type Post } from "./posts-api";

export type PostsResult = { source: "demo" | "supabase" | "error"; posts: Post[] };
export const getPosts = cache(async (locale: Locale, collection: Collection, slug?: string): Promise<PostsResult> => {
  if (slug !== undefined && !validSlug(slug)) return { source: "demo", posts: [] };
  let config;
  try {
    config = readConfig(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  } catch {
    return { source: "error", posts: [] };
  }
  if (!config) {
    const items = dictionaries[locale][collection].items;
    return { source: "demo", posts: items.filter((item) => !slug || item.slug === slug)
      .map((item) => ({ ...item, publishedAt: null })) };
  }
  await connection();
  try {
    return { source: "supabase", posts: await fetchPosts(config, locale, collection, slug) };
  } catch {
    return { source: "error", posts: [] };
  }
});
