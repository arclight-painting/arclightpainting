import part1 from "./all-1.json";
import part2 from "./all-2.json";
import part3 from "./all-3.json";
import part4 from "./all-4.json";
import type { SiteReview } from "@/lib/siteReviews";

// Only the /reviews page imports this, so no other page downloads the full list.
export const allReviews = [...part1, ...part2, ...part3, ...part4] as SiteReview[];
