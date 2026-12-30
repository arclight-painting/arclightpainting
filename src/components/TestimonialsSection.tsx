import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReviewStars from "@/components/ReviewStars";
import { useReviewChanges } from "@/lib/liveReviews";
import { getCarousel, reviewLink, sourceNames, type SiteReview } from "@/lib/siteReviews";

function getHeading(cityName?: string, serviceName?: string): JSX.Element {
  if (serviceName === "Color Consultation") {
    return (
      <>What Clients Are <span className="text-accent">Saying</span> About Our Color Consultation</>
    );
  }
  if (serviceName) {
    return (
      <>What Clients Are <span className="text-accent">Saying</span> About Our {serviceName}</>
    );
  }
  if (cityName) {
    return (
      <>What Clients in {cityName} Are <span className="text-accent">Saying</span></>
    );
  }
  return (
    <>What Clients Are <span className="text-accent">Saying</span></>
  );
}

interface TestimonialsSectionProps {
  cityName?: string;
  serviceName?: string;
  /** City pages pass every review from their city; other pages use the hand-picked list. */
  reviews?: SiteReview[];
}

const TestimonialsSection = ({ cityName, serviceName, reviews }: TestimonialsSectionProps) => {
  const changes = useReviewChanges();
  const testimonials = (reviews?.length ? reviews : getCarousel(serviceName)).filter((review) => !changes?.hidden.includes(review.id));
  const [selected, setCurrent] = useState(0);
  const current = Math.min(selected, testimonials.length - 1);

  const prev = () => setCurrent(current === 0 ? testimonials.length - 1 : current - 1);
  const next = () => setCurrent(current === testimonials.length - 1 ? 0 : current + 1);

  if (!testimonials.length) return null;

  return (
    <section id="review" className="pt-20 pb-8 bg-secondary relative">

      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          {getHeading(cityName, serviceName)}
        </h2>

        {/* Slider */}
        <div className="max-w-2xl mx-auto relative">
          <div className="bg-card rounded-xl p-8 md:p-10 border border-border/50 shadow-lg text-center">

            {/* Quote icon */}
            <Quote className="h-8 w-8 text-accent/30 mx-auto mb-4" />

            {/* Every review is in the page's HTML; only the current one shows. */}
            {testimonials.map((t, i) => (
              <div key={t.id} hidden={i !== current}>
                <ReviewStars rating={t.rating} className="justify-center mb-4" />
                <p className="text-muted-foreground leading-relaxed mb-6">{t.text}</p>
                <p className="font-bold">{t.name}</p>
                {t.town && <p className="text-sm text-muted-foreground">{t.town}</p>}
                {!serviceName && t.services && <p className="text-sm text-muted-foreground">{t.services.join(" · ")}</p>}
                {reviewLink(t) && (
                  <a href={reviewLink(t)} target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:underline">
                    Read on {sourceNames[t.source]}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <Button variant="outline" size="icon" onClick={prev} aria-label="Previous review">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {testimonials.length > 8 ? (
              <span className="text-sm text-muted-foreground tabular-nums" aria-live="polite">{current + 1} of {testimonials.length}</span>
            ) : (
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      i === current ? "bg-accent" : "bg-border"
                    }`}
                    aria-label={`Go to review ${i + 1}`}
                  />
                ))}
              </div>
            )}
            <Button variant="outline" size="icon" onClick={next} aria-label="Next review">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
