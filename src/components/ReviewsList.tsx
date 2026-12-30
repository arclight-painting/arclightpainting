import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import ReviewStars from "@/components/ReviewStars";
import { allReviews } from "@/data/reviews/all";
import { reviewStats, sourceNames, type ReviewSource, type SiteReview } from "@/lib/siteReviews";

const PAGE_SIZE = 24;
const LONG_REVIEW = 420;
const GOOGLE_PROFILE = "https://maps.app.goo.gl/Q3E8cyNn3tbnnqkC9";

const countBy = (key: (review: SiteReview) => string | undefined) => {
  const counts = new Map<string, number>();
  allReviews.forEach((review) => {
    const value = key(review);
    if (value) counts.set(value, (counts.get(value) || 0) + 1);
  });
  return [...counts.entries()];
};

const sources = countBy((review) => review.source).sort((a, b) => b[1] - a[1]);
const towns = countBy((review) => review.town).sort((a, b) => a[0].localeCompare(b[0]));

const formatDate = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

const ReviewCard = ({ review, hidden }: { review: SiteReview; hidden: boolean }) => {
  const [open, setOpen] = useState(false);
  const isLong = review.text.length > LONG_REVIEW;

  return (
    <article hidden={hidden} className="bg-card rounded-xl p-6 border border-border/50 shadow-sm">
      <ReviewStars rating={review.rating} className="mb-3" />
      <p className={`text-muted-foreground leading-relaxed whitespace-pre-line ${isLong && !open ? "line-clamp-[9]" : ""}`}>
        {review.text}
      </p>
      {isLong && (
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="mt-2 text-sm font-semibold text-accent hover:underline">
          {open ? "Show less" : "Read more"}
        </button>
      )}
      <p className="font-bold mt-4">{review.name}</p>
      <p className="text-sm text-muted-foreground">
        {[review.town, review.date && formatDate(review.date)].filter(Boolean).join(" · ")}
      </p>
      {review.url ? (
        <a href={review.url} target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:underline">
          Read on {sourceNames[review.source]}
        </a>
      ) : (
        <p className="text-sm text-muted-foreground">{sourceNames[review.source]}</p>
      )}
    </article>
  );
};

const selectClass = "h-11 w-full sm:w-auto rounded-md border border-border bg-card px-3 text-base";

const ReviewsList = () => {
  const [source, setSource] = useState("");
  const [town, setTown] = useState("");
  const [shown, setShown] = useState(PAGE_SIZE);

  const matching = useMemo(
    () => allReviews.filter((review) => (!source || review.source === source) && (!town || review.town === town)),
    [source, town],
  );
  const choose = (set: (value: string) => void) => (event: React.ChangeEvent<HTMLSelectElement>) => {
    set(event.target.value);
    setShown(PAGE_SIZE);
  };

  return (
    <section className="py-16 bg-[#f4fbfb]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            {reviewStats.googleRating} Stars on <span className="text-accent">Google</span>
          </h2>
          <ReviewStars rating={Number(reviewStats.googleRating)} className="justify-center mb-3" />
          <p className="text-lg text-muted-foreground">
            Average of {reviewStats.googleReviewCount} Google reviews.{" "}
            <a href={GOOGLE_PROFILE} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              See them all on Google
            </a>
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Below are {allReviews.length} customer reviews of 4 stars and up, from Google, Yelp, Facebook, NiceJob, BBB and our own final walkthrough forms.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-3 mb-8">
          <select aria-label="Filter by city" value={town} onChange={choose(setTown)} className={selectClass}>
            <option value="">All cities</option>
            {towns.map(([name, count]) => <option key={name} value={name}>{name} ({count})</option>)}
          </select>
          <select aria-label="Filter by source" value={source} onChange={choose(setSource)} className={selectClass}>
            <option value="">All sources</option>
            {sources.map(([name, count]) => <option key={name} value={name}>{sourceNames[name as ReviewSource]} ({count})</option>)}
          </select>
        </div>

        {/* Every matching review is in the page's HTML; "Show more" only reveals it. */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {matching.map((review, i) => <ReviewCard key={review.id} review={review} hidden={i >= shown} />)}
        </div>

        <div className="text-center mt-10" aria-live="polite">
          <p className="text-sm text-muted-foreground mb-4">
            {matching.length ? `Showing ${Math.min(shown, matching.length)} of ${matching.length} reviews` : "No reviews match both choices."}
          </p>
          {shown < matching.length && (
            <Button variant="outline" size="lg" onClick={() => setShown(shown + PAGE_SIZE)}>Show more reviews</Button>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewsList;
