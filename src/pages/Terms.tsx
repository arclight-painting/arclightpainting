import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import LegalDocument from "@/components/LegalDocument";
import terms from "@/data/legal/terms_and_conditions.json";

const Terms = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title="Terms & Conditions | Arclight Painting"
      description="Terms & Conditions for JobTrack, the ADOS/JobTrack application operated by Pro Painters Alliance LLC (dba Arclight Painting & Property Services) for scheduling, job tracking, quoting, invoicing and payments."
      canonical="/terms"
    />
    <Header />
    <section className="py-16">
      <div className="container mx-auto max-w-4xl px-4">
        <LegalDocument body={terms.body_md} />
      </div>
    </section>
    <Footer />
  </div>
);

export default Terms;
