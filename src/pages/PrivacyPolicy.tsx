import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import LegalDocument from "@/components/LegalDocument";
import policy from "@/data/legal/privacy_policy.json";

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title="Privacy Policy | Arclight Painting"
      description="Read Arclight Painting's privacy policy to understand how we collect, use, disclose, and protect personal information when you contact us or use our website."
      canonical="/privacy-policy"
    />
    <Header />
    <section className="py-16">
      <div className="container mx-auto max-w-4xl px-4">
        <LegalDocument body={policy.body_md} />
      </div>
    </section>
    <Footer />
  </div>
);

export default PrivacyPolicy;
