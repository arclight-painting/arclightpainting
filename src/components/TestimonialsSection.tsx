import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReviewStars from "@/components/ReviewStars";
import { getCarousel, sourceNames } from "@/lib/siteReviews";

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
}

const TestimonialsSection = ({ cityName, serviceName }: TestimonialsSectionProps) => {
  const testimonials = getCarousel(cityName, serviceName);
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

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
                {t.url && (
                  <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:underline">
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
