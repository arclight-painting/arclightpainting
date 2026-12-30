import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import ReviewStars from "@/components/ReviewStars";
import latest from "@/data/reviews/latest.json";
import { useReviewChanges } from "@/lib/liveReviews";
import { sourceNames, type SiteReview } from "@/lib/siteReviews";

const SECONDS_EACH = 6;
const CLOSED_KEY = "review-popup-closed";

const wasClosed = () => {
  try {
    return sessionStorage.getItem(CLOSED_KEY) === "1";
  } catch {
    return false;
  }
};

/** Our newest reviews of 4 stars and up, one at a time, once a visitor reaches the bottom of a page. */
const ReviewPopup = () => {
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(wasClosed);
  const [current, setCurrent] = useState(0);
  const changes = useReviewChanges();

  const reviews = useMemo(() => {
    const added = (changes?.reviews ?? []).filter((review) => review.date && review.text && review.rating >= 4);
    const changed = new Set([...(changes?.hidden ?? []), ...(changes?.reviews ?? []).map((review) => review.id)]);
    return [...added, ...(latest as SiteReview[]).filter((review) => !changed.has(review.id))]
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
      .slice(0, 10);
  }, [changes]);

  useEffect(() => {
    if (closed || visible) return;
    // Waits for a real scroll, so it never covers the top of a page or gets saved into the prerendered HTML.
    const onScroll = () => {
      const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      if (window.scrollY > 300 && left < 400) setVisible(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [closed, visible]);

  useEffect(() => {
    if (!visible || closed || reviews.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setCurrent((c) => c + 1), SECONDS_EACH * 1000);
    return () => window.clearInterval(timer);
  }, [visible, closed, reviews.length]);

  const review = reviews[current % (reviews.length || 1)];
  const close = () => {
    setClosed(true);
    try {
      sessionStorage.setItem(CLOSED_KEY, "1");
    } catch {
      // Storage can be blocked; the pop-up still closes on this page.
    }
  };

  if (!visible || closed || !review) return null;

  return (
    <aside aria-label="Recent review" className="fixed bottom-4 left-4 z-40 flex w-[calc(100%-2rem)] max-w-xs items-start gap-2 rounded-xl border border-border/50 bg-card p-4 shadow-lg">
      <Link to="/reviews" className="flex-1">
        <ReviewStars rating={review.rating} className="mb-1" />
        <span className="block font-bold">{review.name}</span>
        <span className="block text-sm text-muted-foreground">
          {[review.town, sourceNames[review.source]].filter(Boolean).join(" · ")}
        </span>
      </Link>
      <button type="button" onClick={close} aria-label="Close" className="-mr-2 -mt-2 p-2 text-muted-foreground hover:text-foreground">
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </aside>
  );
};

export default ReviewPopup;
