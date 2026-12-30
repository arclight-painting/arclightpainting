import carouselData from "@/data/reviews/carousels.json";
import stats from "@/data/reviews/stats.json";

export type ReviewSource = "google" | "yelp" | "facebook" | "nicejob" | "bbb" | "walkthrough";

export interface SiteReview {
  id: string;
  name: string;
  town?: string;
  rating: number;
  source: ReviewSource;
  url?: string;
  date?: string;
  text: string;
}

export const reviewStats = stats;
export const carousels = carouselData as Record<string, SiteReview[]>;

export const sourceNames: Record<ReviewSource, string> = {
  google: "Google",
  yelp: "Yelp",
  facebook: "Facebook",
  nicejob: "NiceJob",
  bbb: "BBB",
  walkthrough: "Final walkthrough form",
};

export function getCarousel(cityName?: string, serviceName?: string): SiteReview[] {
  return (serviceName && carousels[serviceName]) || (cityName && carousels[cityName]) || carousels.homepage;
}
