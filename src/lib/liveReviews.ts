import { useEffect, useState } from "react";
import { reviewStats, type SiteReview } from "@/lib/siteReviews";

const ENDPOINT = "https://bwrdinsdhsirzouiqyic.supabase.co/rest/v1/rpc/fn_site_reviews_public";
// Publishable key: safe in the browser, it can only call functions opened to the public.
const API_KEY = "sb_publishable_VYfCE7wQVMxHyWxaEs5w2Q_R3MwHyPX";

export interface ReviewChanges {
  count: number;
  average: number;
  hidden: string[];
  reviews: SiteReview[];
}

let request: Promise<ReviewChanges | null> | undefined;

/** Only what changed since the saved copy, once per visit. If it fails, the saved copy stays. */
const loadChanges = () =>
  (request ??= fetch(ENDPOINT, {
    method: "POST",
    headers: { apikey: API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ p_since: reviewStats.asOf }),
  })
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => (data && Array.isArray(data.reviews) && Array.isArray(data.hidden) ? data : null))
    .catch(() => null));

export function useReviewChanges(): ReviewChanges | null {
  const [changes, setChanges] = useState<ReviewChanges | null>(null);
  useEffect(() => {
    let mounted = true;
    loadChanges().then((data) => mounted && setChanges(data));
    return () => {
      mounted = false;
    };
  }, []);
  return changes;
}

/** Saved list plus changes: new reviews added, edited ones replaced, switched-off ones removed; newest first. */
export function applyChanges(saved: SiteReview[], changes: ReviewChanges | null): SiteReview[] {
  if (!changes || (!changes.reviews.length && !changes.hidden.length)) return saved;
  const byId = new Map(saved.map((review) => [review.id, review]));
  changes.reviews.forEach((review) => byId.set(review.id, review));
  changes.hidden.forEach((id) => byId.delete(id));
  return [...byId.values()].sort((a, b) => (b.date || "").localeCompare(a.date || "") || a.id.localeCompare(b.id));
}
