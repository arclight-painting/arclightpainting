import carouselData from "@/data/reviews/carousels.json";
import stats from "@/data/reviews/stats.json";

export type ReviewSource = "google" | "yelp" | "facebook" | "nicejob" | "bbb" | "houzz" | "nextdoor" | "angi" | "walkthrough";

export interface SiteReview {
  id: string;
  name: string;
  town?: string;
  rating: number;
  source: ReviewSource;
  url?: string;
  date?: string;
  /** The services on the job, or named in the review. Missing when unknown. */
  services?: string[];
  /** Missing when the customer left stars only. */
  text?: string;
}

export const reviewStats = stats;
export const carousels = carouselData as Record<string, SiteReview[]>;

export const sourceNames: Record<ReviewSource, string> = {
  google: "Google",
  yelp: "Yelp",
  facebook: "Facebook",
  nicejob: "NiceJob",
  bbb: "BBB",
  houzz: "Houzz",
  nextdoor: "Nextdoor",
  angi: "Angi",
  walkthrough: "Final walkthrough form",
};

/** Where to send readers when a review has no link of its own yet. */
const profiles: Partial<Record<ReviewSource, string>> = {
  google: "https://maps.app.goo.gl/Q3E8cyNn3tbnnqkC9",
  yelp: "https://www.yelp.com/biz/arclight-painting-bothell",
  facebook: "https://www.facebook.com/arclightpainting/",
  bbb: "https://www.bbb.org/us/wa/bothell/profile/painting-contractors/arclight-painting-llc-1296-1000057322",
};
export const reviewLink = (review: SiteReview) => review.url ?? profiles[review.source];

/** Opens Google's own review form for Arclight Painting. */
export const WRITE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJz5SasNZgkFQRvpmtZQsHNjI";

export const getCarousel = (serviceName?: string): SiteReview[] => (serviceName && carousels[serviceName]) || carousels.homepage;

/** One decimal, rounded down, so 4.95 never reads as 5.0. */
export const formatAverage = (average: number) => (Math.floor(average * 10) / 10).toFixed(1);
