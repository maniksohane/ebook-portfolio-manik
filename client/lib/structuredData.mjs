import { business, socialLinks } from "./business.mjs";
import { siteOrigin } from "./site.mjs";

// The site presents the business, never a person, so structured data names
// only the organisation.
export const organizationId = `${siteOrigin}/#organization`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": organizationId,
        name: business.name,
        url: siteOrigin,
        logo: `${siteOrigin}/brand-mark.png`,
        image: `${siteOrigin}/og-ebooks.png`,
        email: business.email,
        telephone: business.phone.replace(/\s/g, ""),
        address: {
          "@type": "PostalAddress",
          streetAddress: business.addressLines[0],
          addressLocality: "Indore",
          addressRegion: "Madhya Pradesh",
          postalCode: "452016",
          addressCountry: "IN",
        },
        areaServed: "Worldwide",
        knowsAbout: ["Microsoft Dynamics 365", "Dataverse", "Power Platform", "Power Apps", "Copilot Studio", "Power Pages", "SharePoint"],
        sameAs: socialLinks.map((link) => link.href),
      },
      {
        "@type": "WebSite",
        "@id": `${siteOrigin}/#website`,
        name: business.name,
        url: siteOrigin,
        inLanguage: "en",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteOrigin}${path}` })),
  };
}
