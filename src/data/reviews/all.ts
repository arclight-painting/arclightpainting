import part1 from "./all-1.json";
import part2 from "./all-2.json";
import part3 from "./all-3.json";
import part4 from "./all-4.json";
import part5 from "./all-5.json";
import part6 from "./all-6.json";
import type { SiteReview } from "@/lib/siteReviews";

// Only /reviews and the city pages import this, so no other page downloads the full list.
export const allReviews = [...part1, ...part2, ...part3, ...part4, ...part5, ...part6] as SiteReview[];
