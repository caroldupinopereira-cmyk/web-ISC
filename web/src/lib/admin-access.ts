import type { SupabaseClient } from "@supabase/supabase-js";

export type AdminAccess = "admin" | "anonymous" | "denied" | "unavailable";

export function loginInput(formData: FormData): { email: string; password: string } | null {
  const rawEmail = formData.get("email");
  const password = formData.get("password");
  if (typeof rawEmail !== "string" || typeof password !== "string") return null;
  const email = rawEmail.trim();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || password.length < 1 || password.length > 256) return null;
  return { email, password };
}

export async function checkAdmin(client: SupabaseClient): Promise<AdminAccess> {
  try {
    // getUser meminta validasi Supabase Auth, bukan mempercayai isi cookie.
    const { data: { user }, error } = await client.auth.getUser();
    if (error || !user) return "anonymous";
    if (user.is_anonymous) return "denied";
    const { data: membership, error: membershipError } = await client
      .from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
    if (membershipError) return "unavailable";
    return membership?.user_id === user.id ? "admin" : "denied";
  } catch {
    return "unavailable";
  }
}
