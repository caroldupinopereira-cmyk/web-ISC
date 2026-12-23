export type Collection = "news" | "announcements" | "activities";
export type Post = {
  slug: string;
  title: string;
  summary: string;
  body: string[];
  publishedAt: string | null;
};
export type PublicConfig = { url: string; key: string };
const kinds = { news: "news", announcements: "announcement", activities: "activity" };
export const validSlug = (slug: string) => slug.length <= 120 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug);

export function readConfig(urlValue?: string, keyValue?: string): PublicConfig | null {
  const url = urlValue?.trim();
  const key = keyValue?.trim();
  if (!url && !key) return null;
  if (!url || !key || !/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) throw new Error("Invalid public configuration");
  const parsed = new URL(url);
  if (parsed.protocol !== "https:" || !/^[a-z0-9-]+\.supabase\.co$/.test(parsed.hostname)
    || parsed.username || parsed.password || parsed.port || parsed.search || parsed.hash || parsed.pathname !== "/") {
    throw new Error("Invalid Supabase URL");
  }
  return { url: parsed.origin, key };
}

export async function fetchPosts(config: PublicConfig, locale: "tet" | "pt", collection: Collection,
  slug?: string, request: typeof fetch = fetch): Promise<Post[]> {
  if (slug !== undefined && !validSlug(slug)) return [];
  const now = new Date();
  const url = new URL("/rest/v1/posts", config.url);
  url.search = new URLSearchParams({
    select: "slug,title,summary,body,published_at,status,locale,kind",
    locale: `eq.${locale}`, kind: `eq.${kinds[collection]}`, status: "eq.published",
    published_at: `lte.${now.toISOString()}`, order: "published_at.desc,slug.asc",
    limit: slug ? "1" : "50",
    ...(slug ? { slug: `eq.${slug}` } : {}),
  }).toString();
  const response = await request(url, {
    headers: { apikey: config.key, Accept: "application/json" },
    cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Content request failed");
  const rows: unknown = await response.json();
  if (!Array.isArray(rows)) throw new Error("Invalid content response");
  return rows.map((row: unknown) => {
    if (!row || typeof row !== "object") throw new Error("Invalid content row");
    const value = row as Record<string, unknown>;
    for (const [field, limit] of [["title", 200], ["summary", 500], ["body", 50000]] as const) {
      if (typeof value[field] !== "string" || !value[field].trim() || [...value[field]].length > limit) throw new Error("Invalid content text");
    }
    if (typeof value.slug !== "string" || !validSlug(value.slug)
      || value.status !== "published" || value.locale !== locale || value.kind !== kinds[collection]
      || typeof value.published_at !== "string" || !Number.isFinite(Date.parse(value.published_at))
      || Date.parse(value.published_at) > now.getTime() || (slug && value.slug !== slug)) {
      throw new Error("Invalid publication");
    }
    return { slug: value.slug, title: value.title as string, summary: value.summary as string,
      body: (value.body as string).split(/\r?\n\s*\r?\n/), publishedAt: value.published_at };
  });
}
