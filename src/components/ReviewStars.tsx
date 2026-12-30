import { Star } from "lucide-react";

const ReviewStars = ({ rating, className = "" }: { rating: number; className?: string }) => (
  <div className={`flex gap-0.5 ${className}`} role="img" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} aria-hidden="true" className={`h-4 w-4 ${n <= Math.round(rating) ? "fill-accent text-accent" : "text-border"}`} />
    ))}
  </div>
);

export default ReviewStars;
