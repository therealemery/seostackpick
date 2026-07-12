import type { Metadata } from "next";

import Container from "@/components/Container";
import Section from "@/components/Section";
import ToolCard from "@/components/ToolCard";
import AffiliateDisclosure from "@/components/AffiliateDisclosure";
import CTA from "@/components/CTA";
import { tools } from "@/data/tools";
import { siteDetails } from "@/data/siteDetails";

export const metadata: Metadata = {
  title: "AI SEO Tools Directory",
  description:
    "Browse and compare AI SEO tools for content writing, keyword research, optimization, technical SEO, and rank tracking.",
  alternates: {
    canonical: `${siteDetails.siteUrl}/tools`,
  },
  openGraph: {
    title: `AI SEO Tools Directory | ${siteDetails.siteName}`,
    description:
      "Browse and compare AI SEO tools for content writing, keyword research, optimization, technical SEO, and rank tracking.",
    url: `${siteDetails.siteUrl}/tools`,
    type: "website",
  },
};

export default function ToolsPage() {
  return (
    <Container className="pt-28 md:pt-36">
      <Section
        id="tools"
        title="AI SEO Tools Directory"
        description="Compare pricing, features, ratings, and free trials across the best AI SEO tools."
      >
        <AffiliateDisclosure className="mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </Section>
      <CTA />
    </Container>
  );
}
