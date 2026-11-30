import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Gift, Home, PaintRoller, Phone, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead, { faqPageSchema } from "@/components/SEOHead";
import FAQSection from "@/components/FAQSection";
import CustomerReferralForm from "@/components/CustomerReferralForm";
import { Button } from "@/components/ui/button";
import heroPhoto from "@/assets/interior-painting-entryway-staircase-bothell.webp";
import { friendExpectations, referralProgramCta, referralProgramFAQ, referralProgramHero, referralProgramSeo, referralProgramSteps, thankYouBand, whoCanReferCards } from "@/data/referralProgram";

const cardIcons = [Home, PaintRoller, Users];

/** Brand rule: highlight "Quote" in pink inside TrueQuote™ without changing the words. */
function withTrueQuote(text: string) {
  const parts = text.split("TrueQuote™");
  return parts.map((part, i) => <Fragment key={i}>{part}{i < parts.length - 1 && <>True<span className="text-accent">Quote</span>™</>}</Fragment>);
}

function CtaButtons({ banner = false }: { banner?: boolean }) {
  return <div className="flex flex-wrap gap-3">
    <Button size="lg" className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90" asChild>{banner ? <a href="#referral-form">Refer a Friend <ArrowRight className="h-4 w-4" /></a> : <Link to="/schedule">{referralProgramCta.quoteLabel} <ArrowRight className="h-4 w-4" /></Link>}</Button>
    <Button size="lg" variant="outline" className="gap-2 bg-background/90" asChild><a href={referralProgramCta.phoneHref}><Phone className="h-4 w-4" /> {referralProgramCta.callLabel}</a></Button>
  </div>;
}

export default function ReferralProgram() {
  return <div className="min-h-screen bg-background text-foreground">
    <SEOHead title={referralProgramSeo.title} description={referralProgramSeo.description} canonical={referralProgramSeo.canonical} jsonLd={faqPageSchema(referralProgramFAQ)} />
    <Header />
    <main>
      <section className="relative isolate overflow-hidden">
        <img src={heroPhoto} alt="A freshly painted entryway and staircase in a Bothell-area home" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/95 to-secondary/20" />
        <div className="container relative mx-auto px-4 py-14 md:py-20">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-bold uppercase text-accent">{referralProgramHero.eyebrow}</p>
            <h1 className="mb-6 text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[1.08]">Know Someone Who Needs a Painter? <span className="text-accent">Send Them Our Way.</span></h1>
            <p className="max-w-2xl text-lg md:text-xl leading-relaxed">{referralProgramHero.sub}</p>
            <div className="mt-8"><CtaButtons banner /></div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-10 text-center text-3xl md:text-4xl font-bold">Who Can <span className="text-accent">Refer?</span></h2>
          <div className="grid gap-5 md:grid-cols-3">
            {whoCanReferCards.map(({ title, text }, i) => { const Icon = cardIcons[i]; return <article key={title} className="rounded-lg border border-border bg-card p-6"><Icon className="mb-5 h-9 w-9 text-accent" /><h3 className="mb-3 text-xl font-bold">{title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{text}</p></article>; })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-12 text-center text-3xl md:text-4xl font-bold">How It <span className="text-accent">Works</span></h2>
          <ol className="grid gap-10 md:grid-cols-3">
            {referralProgramSteps.map((step, i) => <li key={step} className="text-center"><div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-xl font-bold text-accent-foreground">{i + 1}</div><p className="leading-relaxed text-muted-foreground">{withTrueQuote(step)}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="border-y border-accent/25 bg-accent/5 py-8">
        <div className="container mx-auto flex flex-col items-center justify-center gap-4 px-4 text-center md:flex-row md:text-left">
          <Gift className="h-10 w-10 shrink-0 text-accent" />
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-accent">{thankYouBand.heading}</h2>
            <p className="text-lg md:text-xl">{thankYouBand.text}</p>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-10 text-center text-3xl md:text-4xl font-bold">What Your Friends <span className="text-accent">Can Expect</span></h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {friendExpectations.map(item => <li key={item} className="flex items-start gap-3 rounded-lg border border-border bg-card p-5"><CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-accent" /><span className="leading-relaxed">{withTrueQuote(item)}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-3xl md:text-4xl font-bold">Ready to <span className="text-accent">Refer Someone?</span></h2>
          <p className="mb-8 text-lg leading-relaxed text-muted-foreground">{withTrueQuote(referralProgramCta.text)}</p>
          <div className="flex justify-center"><CtaButtons /></div>
        </div>
      </section>

      <CustomerReferralForm />
      <FAQSection faqs={referralProgramFAQ} heading="Referral Program FAQ" />
    </main>
    <Footer />
  </div>;
}
