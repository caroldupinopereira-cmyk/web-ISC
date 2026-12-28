export type PublicContentSource = "demo" | "supabase" | "error";

// A configured database is authoritative, including empty/deleted results.
// Local examples are used only when the application has no database configured.
export function selectPublicContent<T>(source: PublicContentSource, database: T[], examples: T[]): T[] {
  if (source === "demo") return examples;
  if (source === "supabase") return database;
  return [];
}
