import { useLocation } from "react-router-dom";

/** The online quote (JobTrack). TrueQuote™ is the brand; "fast quote" is plain words for getting one online. Every quote button goes here first; the Pricing page also offers /schedule. */
export const FAST_QUOTE_URL = "https://app.arclightpainting.com/estimate";

/** Commercial work is never priced online, so every quote button on its page opens the booking page. */
export const useQuoteLink = () =>
  /^\/services\/commercial-painting\/?$/.test(useLocation().pathname)
    ? { href: "/schedule", label: "Schedule an Estimate" }
    : { href: FAST_QUOTE_URL, label: "Get a TrueQuote" };
