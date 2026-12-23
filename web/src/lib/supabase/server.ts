import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { readConfig } from "@/lib/posts-api";

export async function authClient(writable = false) {
  let config;
  try {
    config = readConfig(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  } catch { return null; }
  if (!config) return null;
  const store = await cookies();
  return createServerClient(config.url, config.key, {
    cookieOptions: { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store", signal: AbortSignal.timeout(10000) }) },
    cookies: {
      getAll: () => store.getAll(),
      setAll(cookiesToSet) {
        // Server Components hanya membaca; Proxy memperbarui cookie sesi.
        if (writable) cookiesToSet.forEach(({ name, value, options }) => store.set(name, value, options));
      },
    },
  });
}
