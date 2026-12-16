const DEFAULT_SUPABASE_URL = "https://gusfxudogkfingqjqfpa.supabase.co";
const DEFAULT_SUPABASE_BUCKET = "project-images";

export function getSupabasePublicUrlBase(): string {
  const rawUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    DEFAULT_SUPABASE_URL;
  const bucket =
    process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET ||
    process.env.SUPABASE_STORAGE_BUCKET ||
    DEFAULT_SUPABASE_BUCKET;

  return `${rawUrl.replace(/\/+$/, "")}/storage/v1/object/public/${encodeURIComponent(bucket)}`;
}

export function supabaseImageUrl(pathOrUrl: string): string {
  const trimmed = pathOrUrl.trim();
  if (!trimmed) {
    return trimmed;
  }

  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("blob:")
  ) {
    return trimmed;
  }

  const normalized = trimmed.replace(/^\/+/, "");
  const encodedPath = normalized
    .split("/")
    .filter(Boolean)
    .map(encodeURIComponent)
    .join("/");

  return `${getSupabasePublicUrlBase()}/${encodedPath}`;
}
