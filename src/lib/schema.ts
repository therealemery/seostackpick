import { siteDetails } from "@/data/siteDetails";
import type { Tool } from "@/data/tools";

const baseUrl = siteDetails.siteUrl.replace(/\/$/, "");

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteDetails.siteName,
    url: baseUrl,
    logo: `${baseUrl}/images/logo.png`,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteDetails.siteName,
    url: baseUrl,
    publisher: {
      "@type": "Organization",
      name: siteDetails.siteName,
      url: baseUrl,
    },
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${baseUrl}${item.url}`,
    })),
  };
}

export function faqSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function itemListSchema(
  tools: Pick<Tool, "name" | "slug">[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Best AI SEO Tools in 2026",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.name,
      url: `${baseUrl}/tools/${tool.slug}`,
    })),
  };
}

function extractPrice(pricing: string): string | null {
  const match = pricing.replace(/,/g, "").match(/\$?\s*(\d+(?:\.\d+)?)/);
  return match ? match[1] : null;
}

export function softwareAppSchema(tool: Tool) {
  const price = extractPrice(tool.pricing);

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.description,
    url: `${baseUrl}/tools/${tool.slug}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: price ?? "0",
      priceCurrency: "USD",
      description: tool.pricing,
      url: tool.affiliateUrl || tool.websiteUrl,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: tool.rating,
      bestRating: 5,
      worstRating: 1,
      ratingCount: 1,
    },
  };
}

export function webAppSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free AI SEO Brief Generator",
    description:
      "Generate an SEO content brief from any keyword — search intent, titles, outlines, FAQs, and meta tags.",
    url: `${baseUrl}/free/seo-brief-generator`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}
