type Gtag = (command: "event", eventName: string, params: Record<string, string>) => void;

/**
 * Reports every click on a tel: link to GA4 as `phone_click`.
 * One delegated listener covers current and future phone links.
 */
export const handlePhoneClick = (event: MouseEvent) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const link = target.closest('a[href^="tel:"]');
  if (!link) return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", "phone_click", {
    link_url: link.getAttribute("href") ?? "",
    page_path: window.location.pathname,
  });
};

export const initPhoneClickTracking = () => {
  document.addEventListener("click", handlePhoneClick, true);
  return () => document.removeEventListener("click", handlePhoneClick, true);
};
