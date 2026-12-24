import { useLocation } from "react-router-dom";

/** The FastQuote app (JobTrack). Every quote button goes here first; the Pricing page also offers /schedule. */
export const FAST_QUOTE_URL = "https://app.arclightpainting.com/estimate";

/** Commercial work is never priced on FastQuote, so every quote button on its page opens the booking page. */
export const useQuoteLink = () =>
  /^\/services\/commercial-painting\/?$/.test(useLocation().pathname)
    ? { href: "/schedule", label: "Schedule an Estimate" }
    : { href: FAST_QUOTE_URL, label: "Get a FastQuote" };
