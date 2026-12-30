import "server-only";

import { createClient } from "@supabase/supabase-js";
import { reviewDatabase, type ReviewDatabase } from "./review-handler";
import { toPublicReviews, type PublicReview } from "./reviews";

export function reviewClient({ url, secret }: ReviewDatabase) {
  return createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }, global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store", signal: AbortSignal.timeout(10000) }) } });
}

/** Approved reviews only. A failed read is reported, so an outage is never shown as "no reviews". */
export async function getPublishedReviews(): Promise<{ failed: boolean; reviews: PublicReview[] }> {
  const database = reviewDatabase(process.env);
  if (!database) return { failed: false, reviews: [] };
  try {
    const { data, error } = await reviewClient(database).rpc("list_published_reviews");
    return error ? { failed: true, reviews: [] } : { failed: false, reviews: toPublicReviews(data) };
  } catch { return { failed: true, reviews: [] }; }
}
