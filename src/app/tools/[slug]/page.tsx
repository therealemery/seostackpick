import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BsFillCheckCircleFill, BsStarFill, BsXCircle } from "react-icons/bs";

import Container from "@/components/Container";
import AffiliateDisclosure from "@/components/AffiliateDisclosure";
import ToolCard from "@/components/ToolCard";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import {
  getAlternativeTools,
  getToolBySlug,
  tools,
} from "@/data/tools";
import { siteDetails } from "@/data/siteDetails";
import {
  breadcrumbSchema,
  faqSchema,
  softwareAppSchema,
} from "@/lib/schema";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const tool = getToolBySlug(params.slug);
  if (!tool) {
    return { title: "Tool Not Found" };
  }

  const title = `${tool.name} Review 2026 — Pricing, Features & Alternatives`;
  const description = tool.description;

  return {
    title,
    description,
    alternates: {
      canonical: `${siteDetails.siteUrl}/tools/${tool.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteDetails.siteUrl}/tools/${tool.slug}`,
      type: "article",
    },
  };
}

export default function ToolDetailPage({ params }: Props) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();

  const alternatives = getAlternativeTools(tool);
  const visitUrl = tool.affiliateUrl || tool.websiteUrl;

  return (
    <Container className="pt-28 md:pt-36 pb-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Tools", url: "/tools" },
          { name: tool.name, url: `/tools/${tool.slug}` },
        ])}
      />
      <JsonLd data={softwareAppSchema(tool)} />
      {tool.faq && tool.faq.length > 0 && <JsonLd data={faqSchema(tool.faq)} />}
      <div className="max-w-4xl mx-auto">
        <p className="text-sm text-foreground-accent mb-4">
          <Link href="/tools" className="hover:text-foreground">
            Tools
          </Link>{" "}
          / <span>{tool.name}</span>
        </p>

        <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-10 mb-10">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <p className="text-secondary font-semibold mb-2">{tool.category}</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-3">{tool.name}</h1>
              <p className="text-foreground-accent text-lg">{tool.description}</p>
              {tool.lastVerified && (
                <p className="text-sm text-gray-500 mt-3">
                  Last verified: {tool.lastVerified}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0 bg-hero-background px-4 py-2 rounded-full">
              <BsStarFill className="text-primary" />
              <span className="font-semibold">{tool.rating.toFixed(1)} / 5</span>
            </div>
          </div>

          <AffiliateDisclosure className="mb-6" />

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={visitUrl}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="text-center text-black bg-primary hover:bg-primary-accent px-8 py-3 rounded-full transition-colors"
            >
              Visit {tool.name}
            </a>
            <Link
              href="/best-ai-seo-tools-2026"
              className="text-center bg-hero-background hover:bg-gray-200 px-8 py-3 rounded-full transition-colors"
            >
              See 2026 rankings
            </Link>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Overview</h2>
          <p className="text-foreground-accent leading-relaxed">
            {tool.longDescription || tool.description}
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Best For</h2>
          <ul className="space-y-3">
            {tool.bestFor.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <BsFillCheckCircleFill className="h-5 w-5 text-secondary shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {tool.whoShouldSkip && tool.whoShouldSkip.length > 0 && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Who Should Skip</h2>
            <ul className="space-y-3">
              {tool.whoShouldSkip.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <BsXCircle className="h-5 w-5 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-foreground-accent">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Key Features</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {tool.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 bg-hero-background rounded-xl px-4 py-3"
              >
                <BsFillCheckCircleFill className="h-5 w-5 text-secondary shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Pricing</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <p className="text-2xl font-bold mb-2">{tool.pricing}</p>
            <p className="text-foreground-accent">
              {tool.freeTrial
                ? "Free trial available — verify current terms on the official website."
                : "No free trial listed — check the official website for current offers."}
            </p>
          </div>
        </section>

        <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-2xl font-bold mb-4">Pros</h2>
            <ul className="space-y-3">
              {tool.pros.map((pro) => (
                <li key={pro} className="flex items-start gap-2">
                  <BsFillCheckCircleFill className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                  <span className="text-foreground-accent">{pro}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-2xl font-bold mb-4">Cons</h2>
            <ul className="space-y-3">
              {tool.cons.map((con) => (
                <li key={con} className="flex items-start gap-2">
                  <BsXCircle className="h-5 w-5 text-red-400 mt-0.5 shrink-0" />
                  <span className="text-foreground-accent">{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">My Take</h2>
          <p className="text-foreground-accent leading-relaxed">
            {tool.verdict ||
              `${tool.name} is a solid pick if you need ${tool.bestFor[0]?.toLowerCase() || "SEO support"}. It stands out for ${tool.features[0]?.toLowerCase() || "its core features"}, but you should weigh the pricing and limitations before committing. Compare it with the alternatives below if you want a better fit for your budget or workflow.`}
          </p>
        </section>

        {tool.faq && tool.faq.length > 0 && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">FAQ</h2>
            <div className="space-y-5">
              {tool.faq.map((item) => (
                <div
                  key={item.question}
                  className="border-b border-gray-200 pb-5"
                >
                  <h3 className="text-xl font-semibold mb-2">{item.question}</h3>
                  <p className="text-foreground-accent">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {alternatives.length > 0 && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Alternatives</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {alternatives.map((alt) => (
                <ToolCard key={alt.slug} tool={alt} />
              ))}
            </div>
          </section>
        )}

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Related</h2>
          <ul className="space-y-2 text-foreground-accent">
            <li>
              <Link
                href="/best-ai-seo-tools-2026"
                className="text-secondary hover:underline"
              >
                Best AI SEO Tools 2026
              </Link>
            </li>
            <li>
              <Link
                href="/free/seo-brief-generator"
                className="text-secondary hover:underline"
              >
                Free SEO Brief Generator
              </Link>
            </li>
            <li>
              <Link href="/tools" className="text-secondary hover:underline">
                All tools in the directory
              </Link>
            </li>
          </ul>
        </section>

        <section className="mb-12 bg-hero-background rounded-xl p-6 md:p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to try {tool.name}?</h2>
          <p className="text-foreground-accent mb-6">
            Visit the official site to check current pricing, features, and trial
            options.
          </p>
          <a
            href={visitUrl}
            target="_blank"
            rel="nofollow sponsored noopener"
            className="inline-block text-black bg-primary hover:bg-primary-accent px-8 py-3 rounded-full transition-colors"
          >
            Visit {tool.name}
          </a>
        </section>

        <AffiliateDisclosure className="mb-8" />
      </div>

      <CTA />
    </Container>
  );
}
