import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead, { localBusinessSchema, breadcrumbSchema } from "@/components/SEOHead";
import reviewsHero from "@/assets/customer-reviews-arclight-painting-bothell.webp";
import BlueprintSection from "@/components/BlueprintSection";
import CTASection from "@/components/CTASection";
import ReviewsList from "@/components/ReviewsList";
import { reviewStats } from "@/lib/siteReviews";

const Reviews = () => {

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={`Exceptional Results - ${reviewStats.average}★ from ${reviewStats.countLabel} Reviews | Arclight Painting Bothell, WA`}
        description={`Read ${reviewStats.countLabel} reviews (${reviewStats.average}★) from Arclight Painting customers on Google, Yelp, Facebook and more, in Bothell, Kenmore, Kirkland and across the Eastside.`}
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

      <ReviewsList />

      <BlueprintSection />
      <CTASection />

      <Footer />
    </div>
  );
};

export default Reviews;
