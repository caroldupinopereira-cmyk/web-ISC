"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isLocale } from "@/i18n/config";
import { authClient } from "@/lib/supabase/server";
import { checkAdmin, loginInput } from "@/lib/admin-access";

export async function signIn(locale: string, formData: FormData) {
  if (!isLocale(locale)) redirect("/tet/admin/login");
  function fail(code: string): never {
    redirect(`/${locale}/admin/login?error=${code}`);
  }
  const input = loginInput(formData);
  if (!input) fail("invalid");
  const client = await authClient(true);
  if (!client) fail("unavailable");
  let loginFailed = false;
  try {
    const { error } = await client.auth.signInWithPassword(input);
    loginFailed = Boolean(error);
  } catch { loginFailed = true; }
  if (loginFailed) fail("invalid");
  const access = await checkAdmin(client);
  if (access !== "admin") {
    try { await client.auth.signOut({ scope: "local" }); } catch { /* Akses tetap ditolak. */ }
    fail(access === "unavailable" ? "unavailable" : "denied");
  }
  revalidatePath(`/${locale}/admin`, "layout");
  redirect(`/${locale}/admin`);
}

export async function signOut(locale: string) {
  if (!isLocale(locale)) redirect("/tet/admin/login");
  const client = await authClient(true);
  if (!client) redirect(`/${locale}/admin/login?error=unavailable`);
  let failed = false;
  try {
    const { error } = await client.auth.signOut({ scope: "local" });
    failed = Boolean(error);
  } catch { failed = true; }
  if (failed) redirect(`/${locale}/admin?error=logout`);
  revalidatePath(`/${locale}/admin`, "layout");
  redirect(`/${locale}/admin/login`);
}
