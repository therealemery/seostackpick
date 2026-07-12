import type { Metadata } from "next";

import Container from "@/components/Container";
import SeoBriefGenerator from "@/components/SeoBriefGenerator";
import JsonLd from "@/components/JsonLd";
import { siteDetails } from "@/data/siteDetails";
import { webAppSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Free AI SEO Brief Generator",
  description:
    "Generate an SEO content brief from any keyword — search intent, titles, outlines, FAQs, and meta tags. Free, no signup required.",
  alternates: {
    canonical: `${siteDetails.siteUrl}/free/seo-brief-generator`,
  },
  openGraph: {
    title: "Free AI SEO Brief Generator | SEOStackPick",
    description:
      "Generate an SEO content brief from any keyword — search intent, titles, outlines, FAQs, and meta tags. Free, no signup required.",
    url: `${siteDetails.siteUrl}/free/seo-brief-generator`,
    type: "website",
  },
};

export default function SeoBriefGeneratorPage() {
  return (
    <Container className="pt-28 md:pt-36 pb-10">
      <JsonLd data={webAppSchema()} />
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Free AI SEO Brief Generator
        </h1>
        <p className="text-foreground-accent text-lg mb-8">
          Enter a keyword and get a ready-to-use SEO content brief — search
          intent, title, outline, FAQs, and meta tags. No signup required.
        </p>
        <SeoBriefGenerator />
      </div>
    </Container>
  );
}
