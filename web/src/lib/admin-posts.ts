import "server-only";
import { redirect } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { authClient } from "@/lib/supabase/server";
import { checkAdmin } from "@/lib/admin-access";

export const editorialKinds = ["news", "announcement"];
export const editorColumns = "id,locale,kind,slug,title,summary,body,status,published_at,version";

export async function requireAdmin(locale: Locale, writable = false) {
  const client = await authClient(writable);
  if (!client) redirect(`/${locale}/admin/login?error=unavailable`);
  const access = await checkAdmin(client);
  if (access !== "admin") redirect(`/${locale}/admin/login${access === "anonymous" ? "" : `?error=${access === "denied" ? "denied" : "unavailable"}`}`);
  return client;
}
