import { supabase, getAdminSupabase } from "./supabase";

// ─────────────────────────────────────────────
// STORAGE BUCKET NAMES
// ─────────────────────────────────────────────
export const BUCKETS = {
  HERO_SLIDES: "hero-slides",
  DESTINATIONS: "destinations",
  TRIPS: "trips",
  PARTNER_STAYS: "partner-stays",
  TESTIMONIALS: "testimonials",
} as const;

export type BucketName = (typeof BUCKETS)[keyof typeof BUCKETS];

// ─────────────────────────────────────────────
// getPublicUrl — build the CDN URL for a storage path
// ─────────────────────────────────────────────
export function getPublicUrl(bucket: BucketName, path: string): string {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

// ─────────────────────────────────────────────
// getImageUrl — SMART resolver (backward-compatible)
//
// If the value is already a full URL (e.g. Unsplash), return as-is.
// If it's a storage path (e.g. "abc123.jpg"), build the Supabase URL.
// Returns a fallback placeholder if the value is empty/null.
// ─────────────────────────────────────────────
const PLACEHOLDER =
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800";

export function getImageUrl(
  urlOrPath: string | null | undefined,
  bucket: BucketName,
  fallback: string = PLACEHOLDER
): string {
  if (!urlOrPath) return fallback;

  // Already a full URL (http/https or data URI) → return as-is
  if (
    urlOrPath.startsWith("http://") ||
    urlOrPath.startsWith("https://") ||
    urlOrPath.startsWith("data:")
  ) {
    return urlOrPath;
  }

  // Otherwise treat as a Supabase Storage path
  return getPublicUrl(bucket, urlOrPath);
}

// ─────────────────────────────────────────────
// uploadImage — admin-only upload to Supabase Storage
// Returns the object path within the bucket (NOT the full URL)
// ─────────────────────────────────────────────
export async function uploadImage(
  bucket: BucketName,
  file: File,
  folder?: string
): Promise<{ path: string; publicUrl: string }> {
  const admin = getAdminSupabase();

  // Generate a unique filename
  const ext = file.name.split(".").pop() || "jpg";
  const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const path = folder ? `${folder}/${uniqueName}` : uniqueName;

  const { error } = await admin.storage.from(bucket).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }

  const { data } = admin.storage.from(bucket).getPublicUrl(path);

  return { path, publicUrl: data.publicUrl };
}

// ─────────────────────────────────────────────
// deleteImage — admin-only delete from Supabase Storage
// ─────────────────────────────────────────────
export async function deleteImage(
  bucket: BucketName,
  path: string
): Promise<void> {
  const admin = getAdminSupabase();
  const { error } = await admin.storage.from(bucket).remove([path]);

  if (error) {
    throw new Error(`Delete failed: ${error.message}`);
  }
}
