import { Helmet } from "react-helmet-async";
import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  ogImageAlt?: string;
  jsonLd?: object | object[];
  noIndex?: boolean;
}

const SITE_URL = "https://arclightpainting.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image-2026.jpg`;
const DEFAULT_OG_IMAGE_ALT = "Arclight Painting logo";

const SEOHead = ({ title, description, canonical, ogImage, ogType = "website", ogImageAlt, jsonLd, noIndex }: SEOHeadProps) => {
  const fullTitle = title.includes("Arclight") ? title : `${title} | Arclight Painting`;
  const canonicalUrl = canonical ? `${SITE_URL}${canonical === "/" ? "" : canonical}` : undefined;
  const image = ogImage || DEFAULT_OG_IMAGE;
  const isDefaultImage = image === DEFAULT_OG_IMAGE;
  const imageAlt = ogImageAlt || (isDefaultImage ? DEFAULT_OG_IMAGE_ALT : undefined);

  const jsonLdArray = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  useEffect(() => {
    const upsert = (selector: string, tagName: "meta" | "link", attrs: Record<string, string>) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement(tagName);
        document.head.appendChild(element);
      }
      Object.entries(attrs).forEach(([key, value]) => element?.setAttribute(key, value));
    };

    document.title = fullTitle;
    upsert('meta[name="description"]', "meta", { name: "description", content: description });
    if (canonicalUrl) upsert('link[rel="canonical"]', "link", { rel: "canonical", href: canonicalUrl });
    if (noIndex) upsert('meta[name="robots"]', "meta", { name: "robots", content: "noindex, nofollow" });
    upsert('meta[property="og:title"]', "meta", { property: "og:title", content: fullTitle });
    upsert('meta[property="og:description"]', "meta", { property: "og:description", content: description });
    upsert('meta[property="og:type"]', "meta", { property: "og:type", content: ogType });
    upsert('meta[property="og:image"]', "meta", { property: "og:image", content: image });
    const upsertOrRemove = (property: string, content?: string) => {
      const selector = `meta[property="${property}"]`;
      if (content) upsert(selector, "meta", { property, content });
      else document.head.querySelectorAll(selector).forEach((el) => el.remove());
    };
    upsertOrRemove("og:image:width", isDefaultImage ? "1200" : undefined);
    upsertOrRemove("og:image:height", isDefaultImage ? "630" : undefined);
    upsertOrRemove("og:image:alt", imageAlt);
    if (canonicalUrl) upsert('meta[property="og:url"]', "meta", { property: "og:url", content: canonicalUrl });
    upsert('meta[name="twitter:title"]', "meta", { name: "twitter:title", content: fullTitle });
    upsert('meta[name="twitter:description"]', "meta", { name: "twitter:description", content: description });
    upsert('meta[name="twitter:image"]', "meta", { name: "twitter:image", content: image });
  }, [canonicalUrl, description, fullTitle, image, imageAlt, isDefaultImage, ogType, noIndex]);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} data-rh="true" />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} data-rh="true" />}
      {noIndex && <meta name="robots" content="noindex, nofollow" data-rh="true" />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} data-rh="true" />
      <meta property="og:description" content={description} data-rh="true" />
      <meta property="og:type" content={ogType} data-rh="true" />
      <meta property="og:image" content={image} data-rh="true" />
      {isDefaultImage && <meta property="og:image:width" content="1200" data-rh="true" />}
      {isDefaultImage && <meta property="og:image:height" content="630" data-rh="true" />}
      {imageAlt && <meta property="og:image:alt" content={imageAlt} data-rh="true" />}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} data-rh="true" />}
      <meta property="og:site_name" content="Arclight Painting" data-rh="true" />
      <meta property="og:locale" content="en_US" data-rh="true" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" data-rh="true" />
      <meta name="twitter:title" content={fullTitle} data-rh="true" />
      <meta name="twitter:description" content={description} data-rh="true" />
      <meta name="twitter:image" content={image} data-rh="true" />

      {/* Geo */}
      <meta name="geo.region" content="US-WA" data-rh="true" />
      <meta name="geo.placename" content="Bothell" data-rh="true" />

      {/* JSON-LD */}
      {jsonLdArray.map((ld, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(ld)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEOHead;

// Shared JSON-LD schemas
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HousePainter",
  "@id": "https://arclightpainting.com/#business",
  name: "Arclight Painting",
  image: "https://arclightpainting.com/images/arclight-logo-long-2026.png",
  url: "https://arclightpainting.com",
  telephone: "+14257571199",
  email: "info@arclightpainting.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "9906 NE 204th Place",
    addressLocality: "Bothell",
    addressRegion: "WA",
    postalCode: "98011",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.7601,
    longitude: -122.2054,
  },
  priceRange: "$$",
  foundingDate: "2013",
  slogan: "Real People. Real Purpose. Exceptional Results.",
  award: "Veteran-Owned Business",
  founder: [
    { "@id": "https://arclightpainting.com/about#shawn-nagano" },
    { "@id": "https://arclightpainting.com/about#jennifer-pattison" },
  ],
  paymentAccepted: "Cash, Check, Credit Card, Financing",
  currenciesAccepted: "USD",
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "license",
    name: "Washington State Contractor License",
    identifier: "ARCLIP*747DW",
    recognizedBy: {
      "@type": "GovernmentOrganization",
      name: "Washington State Department of Labor & Industries",
    },
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "190",
    bestRating: "5",
  },
  review: [
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Lauren B" },
      datePublished: "2025-05-01",
      reviewBody: "Friends we trust recommended Arclight and we couldn't have been happier with the result. This is THE BEST experience we have had with having work done on our house in the 11 years we have lived here… we felt like Arclight was our partners in making our vision for our house become reality… Remarkable work all around!",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      publisher: { "@type": "Organization", name: "Google" },
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Frank B" },
      datePublished: "2024-02-01",
      reviewBody: "From the initial quote appointment to the final walk through, this company… was a pleasure to work with. They were courteous and very communicative by texts and emails… Even when there were glitches, they made it right… So much more than just new paint!",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      publisher: { "@type": "Organization", name: "Google" },
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Amruta M" },
      datePublished: "2024-11-01",
      reviewBody: "If you like me are wondering if all the positive reviews about Arclight Painting are legit, in my personal experience they are… their quote was pretty competitive – it was only 10% more than the other quotes I got, and honestly… that extra 10% was money well spent because their service and quality is A+.",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      publisher: { "@type": "Organization", name: "Google" },
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Donna D" },
      datePublished: "2021-05-01",
      reviewBody: "This Company sets the standard for Customer Service, Quality and Craftmanship! From the initial contact to project completion Arclight Painting communicated the timeline and expectations. Daily they arrived on time, cleaned up job site and provided the details on what the next day would hold.",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      publisher: { "@type": "Organization", name: "Google" },
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Jakub K" },
      datePublished: "2024-11-01",
      reviewBody: "We've had several drywall jobs done over the years and Arclight has been my favorite of all of them. They look super smooth and completely like the original wall… Arclight was SO communicative throughout the whole process… Daniel arrived promptly at 8 am… and texted updates on progress.",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      publisher: { "@type": "Organization", name: "Google" },
    },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "16:30",
  },
  areaServed: [
    "Bothell", "Kirkland", "Redmond", "Cottage Lake", "Kenmore",
    "Mill Creek", "Bellevue", "Union Hill-Novelty Hill", "Clearview",
    "Everett", "Lake Forest Park", "Woodinville",
    "Seattle",
  ].map(name => ({ "@type": "City", name, "@id": `https://arclightpainting.com/${name.toLowerCase().replace(/\s+/g, "-")}` })),
  sameAs: [
    "https://maps.app.goo.gl/Q3E8cyNn3tbnnqkC9",
    "https://www.facebook.com/arclightpainting/",
    "https://www.yelp.com/biz/arclight-painting-bothell",
    "https://www.linkedin.com/company/arclightpainting/",
    "https://www.instagram.com/arclightpainting/",
    "https://www.bbb.org/us/wa/bothell/profile/painting-contractors/arclight-painting-llc-1296-1000057322",
    "https://www.angi.com/companylist/us/wa/bothell/arclight-painting-reviews-10518198.htm",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Painting Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Interior Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Exterior Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cabinet Refinishing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Drywall Repair" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Pressure Washing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Popcorn Ceiling Removal" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Painter for a Day" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Color Consultation" } },
    ],
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Arclight Painting",
  url: "https://arclightpainting.com",
};

// Owner / Person schemas — tied to the business via worksFor / founder
export const shawnNaganoSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://arclightpainting.com/about#shawn-nagano",
  name: "Shawn Nagano",
  jobTitle: "Founder & CEO",
  worksFor: { "@id": "https://arclightpainting.com/#business" },
  image: "https://arclightpainting.com/images/wp-content/2025/06/Shawn-Arclight-Painting-Bothell-WA.png",
  url: "https://arclightpainting.com/about",
  knowsAbout: [
    "Interior Painting",
    "Exterior Painting",
    "Cabinet Refinishing",
    "Color Consultation",
    "Residential Painting",
    "Commercial Painting",
  ],
  sameAs: ["https://www.linkedin.com/in/shawn-nagano/"],
};

export const jenniferPattisonSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://arclightpainting.com/about#jennifer-pattison",
  name: "Jennifer Pattison",
  jobTitle: "Co-Founder, Business Development",
  worksFor: { "@id": "https://arclightpainting.com/#business" },
  url: "https://arclightpainting.com/about",
  knowsAbout: [
    "Customer Experience",
    "Business Development",
    "Residential Painting Consultations",
  ],
  sameAs: ["https://www.linkedin.com/in/jennifer-pattison-48950865/"],
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Arclight Painting",
  url: "https://arclightpainting.com",
  logo: "https://arclightpainting.com/images/arclight-logo-long-2026.png",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-425-757-1199",
    contactType: "customer service",
    areaServed: "US",
    availableLanguage: "English",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "9906 NE 204th Place",
    addressLocality: "Bothell",
    addressRegion: "WA",
    postalCode: "98011",
    addressCountry: "US",
  },
};

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: `https://arclightpainting.com${item.url}`,
  })),
});

export const serviceSchema = (name: string, description: string, slug: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: `https://arclightpainting.com/services/${slug}`,
  provider: {
    "@type": "HousePainter",
    name: "Arclight Painting",
    "@id": "https://arclightpainting.com/#business",
  },
  areaServed: {
    "@type": "State",
    name: "Washington",
  },
});

export const faqPageSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(faq => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});

export const serviceAreaSchema = (areaName: string, slug: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: `House Painting in ${areaName}, WA`,
  description,
  url: `https://arclightpainting.com/${slug}`,
  provider: {
    "@type": "HousePainter",
    name: "Arclight Painting",
    "@id": "https://arclightpainting.com/#business",
  },
  areaServed: {
    "@type": "City",
    name: areaName,
    containedInPlace: {
      "@type": "State",
      name: "Washington",
    },
  },
});

export const articleSchema = (title: string, description: string, slug: string, datePublished: string, image: string) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  image,
  datePublished,
  url: `https://arclightpainting.com/${slug}`,
  author: {
    "@type": "Organization",
    name: "Arclight Painting",
    url: "https://arclightpainting.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Arclight Painting",
    logo: {
      "@type": "ImageObject",
      url: "https://arclightpainting.com/images/arclight-logo-long-2026.png",
    },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `https://arclightpainting.com/${slug}`,
  },
});
