import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Star } from "lucide-react";
import SEOHead, { localBusinessSchema, breadcrumbSchema } from "@/components/SEOHead";
import reviewsHero from "@/assets/customer-reviews-arclight-painting-bothell.webp";
import BlueprintSection from "@/components/BlueprintSection";
import CTASection from "@/components/CTASection";

const overallRating = 4.9;
const totalReviews = 190;

const Reviews = () => {

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Exceptional Results - 4.9★ Google Rating | Arclight Painting Bothell, WA"
        description="Read 190+ Google reviews (4.9★) from Arclight Painting customers in Bothell, Kenmore, Kirkland, and across the Eastside."
        canonical="/reviews"
        jsonLd={[
          localBusinessSchema,
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Reviews", url: "/reviews" },
          ]),
        ]}
      />
      <Header />

      {/* Hero with background image */}
      <section className="relative min-h-[400px] md:min-h-[450px] overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <img src={reviewsHero} alt="Arclight Painting consultation" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#f4fbfb] via-[#f4fbfbda] to-transparent" />
        <div className="container mx-auto px-4 relative z-10 py-10 md:py-14">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.1] uppercase tracking-tight mb-4">
            Exceptional <span className="text-accent">Results</span>
          </h1>
          <p className="text-xl md:text-2xl font-semibold mb-4">
            <span className="text-accent">No</span> Shortcuts. <span className="text-accent">No</span> Surprises.
          </p>
           <p className="text-lg md:text-xl text-muted-foreground max-w-[50%]">
            Clear communication, professionalism, and results have made Arclight Painting a <span className="text-accent">trusted</span> name.
          </p>
        </div>
      </section>

      {/* Reviews Widget */}
      <section className="py-16 bg-[#f4fbfb]">
        <div className="container mx-auto px-4 max-w-6xl">
          <iframe
            className="lc_reviews_widget"
            src="https://reputationhub.site/reputation/widgets/review_widget/TGrxHZY8Y5wXqvLyDgYP?widgetId=69cc15ea2717b4bd6928b877"
            frameBorder="0"
            scrolling="no"
            style={{ minWidth: "100%", width: "100%" }}
            title="Customer Reviews Widget"
          />
        </div>
      </section>

      <BlueprintSection />
      <CTASection />

      <Footer />
    </div>
  );
};

export default Reviews;
