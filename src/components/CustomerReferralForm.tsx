import { useEffect } from "react";

export default function CustomerReferralForm() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://link.arclightpainting.com/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);
    return () => { script.remove(); };
  }, []);

  return <section id="referral-form" className="scroll-mt-24 bg-secondary py-16" aria-labelledby="referral-form-heading">
    <div className="container mx-auto max-w-3xl px-4">
      <h2 id="referral-form-heading" className="mb-10 text-center text-3xl md:text-4xl font-bold">Submit a <span className="text-accent">Referral</span></h2>
      <iframe
        src="https://link.arclightpainting.com/widget/form/V9swRBokcNHP3JEitWQJ"
        className="block h-[1000px] w-full rounded-[10px] border-0"
        id="inline-V9swRBokcNHP3JEitWQJ"
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Referral Program"
        data-height="undefined"
        data-layout-iframe-id="inline-V9swRBokcNHP3JEitWQJ"
        data-form-id="V9swRBokcNHP3JEitWQJ"
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
        title="Referral Program"
      />
    </div>
  </section>;
}
