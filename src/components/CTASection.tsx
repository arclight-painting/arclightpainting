import { useQuoteLink } from "@/lib/fastQuote";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface CTASectionProps {
  cityName?: string;
  serviceName?: string;
  footnote?: React.ReactNode;
  /** Pricing only: also offer the booking page. */
  offerSchedule?: boolean;
}

const CTASection = ({ cityName = "Bothell", serviceName = "Home Painting", footnote, offerSchedule = false }: CTASectionProps) => {
  const quote = useQuoteLink();
  const isPFAD = serviceName === "One-Day Painting Service";
  const buttonText = isPFAD ? "Book Now →" : `${quote.label} →`;
  const buttonLink = isPFAD
    ? "https://link.arclightpainting.com/widget/form/ZLPniZseAFrjLPEcU2pc"
    : quote.href;

  const buttonEl = (
    <Button
      size="lg"
      className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg px-10 py-6"
    >
      {buttonText}
    </Button>
  );

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-8">
          Get The Highest-Rated <span className="text-accent">{serviceName}</span> in {cityName}
        </h2>
        {isPFAD ? (
          <a href={buttonLink} target="_blank" rel="noopener noreferrer">
            {buttonEl}
          </a>
        ) : (
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href={buttonLink}>{buttonEl}</a>
            {offerSchedule && (
              <Button size="lg" variant="outline" className="font-bold text-lg px-10 py-6" asChild>
                <Link to="/schedule">Schedule an Estimate →</Link>
              </Button>
            )}
          </div>
        )}
        {footnote}
      </div>
    </section>
  );
};

export default CTASection;
