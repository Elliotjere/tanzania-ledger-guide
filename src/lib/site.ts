// Site-wide constants and the per-page SEO head builder.
export const SITE_URL = "https://accountingsoftwaretanzania.com";
export const SITE_NAME = "Accounting Software Tanzania";

export const COMPANY = {
  legalName: "Stellar Technologies Limited",
  name: "StellarTech",
  url: "https://stellartech.co.tz",
  email: "info@stellartech.co.tz",
  phoneDisplay: "+255 723 451 650",
  phoneE164: "+255723451650",
  whatsapp: "https://wa.me/255723451650",
  city: "Dar es Salaam",
  country: "Tanzania",
};

export const ORG_ID = `${SITE_URL}/#organization`;

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: COMPANY.legalName,
  alternateName: COMPANY.name,
  url: COMPANY.url,
  email: COMPANY.email,
  telephone: COMPANY.phoneE164,
  address: {
    "@type": "PostalAddress",
    addressLocality: COMPANY.city,
    addressCountry: "TZ",
  },
  areaServed: { "@type": "Country", name: "Tanzania" },
};

export function absUrl(path: string) {
  return `${SITE_URL}${path}`;
}

export type Crumb = { name: string; path: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absUrl(c.path),
    })),
  };
}

type SeoInput = {
  path: string; // always with trailing slash, e.g. "/zoho-books/"
  title: string;
  description: string;
  type?: string;
  jsonLd?: object[];
  noindex?: boolean;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export function seo({ path, title, description, type = "website", jsonLd = [], noindex, image, imageAlt, imageWidth = 1200, imageHeight = 800 }: SeoInput) {
  const url = absUrl(path);
  const pageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-TZ",
  };
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_TZ" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(image ? [
        { property: "og:image", content: image },
        { property: "og:image:alt", content: imageAlt ?? title },
        { property: "og:image:width", content: String(imageWidth) },
        { property: "og:image:height", content: String(imageHeight) },
        { name: "twitter:image", content: image },
        { name: "twitter:image:alt", content: imageAlt ?? title },
      ] : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [pageLd, ...jsonLd].map((j) => ({
      type: "application/ld+json",
      children: JSON.stringify(j),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
