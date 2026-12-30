import cityOrder from "@/data/reviews/cityOrder.json";
import type { SiteReview } from "@/lib/siteReviews";

const townsFor: Record<string, string[]> = {
  "Union Hill-Novelty Hill": ["Union Hill, WA", "Novelty Hill, WA"],
};

/** Every written review from this city: the hand-picked ones first, in their set order, then the rest, newest first. */
export function getCityReviews(cityName: string, reviews: SiteReview[]): SiteReview[] {
  const picked = (cityOrder as Record<string, string[]>)[cityName] ?? [];
  const towns = townsFor[cityName] ?? [`${cityName}, WA`];
  const byId = new Map(reviews.map((review) => [review.id, review]));
  const first = picked.map((id) => byId.get(id)).filter((review): review is SiteReview => Boolean(review?.text));
  return [...first, ...reviews.filter((review) => review.text && review.town && towns.includes(review.town) && !picked.includes(review.id))];
}
