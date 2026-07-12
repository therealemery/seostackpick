import type { Metadata } from "next";
import Link from "next/link";
import { BsStarFill } from "react-icons/bs";

import Container from "@/components/Container";
import AffiliateDisclosure from "@/components/AffiliateDisclosure";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { getToolBySlug, tools } from "@/data/tools";
import { siteDetails } from "@/data/siteDetails";
import {
  awards,
  faqs,
  rankingSlugs,
  reviewOverrides,
  roundupMeta,
} from "@/data/roundup-2026";
import {
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: {
    absolute: "Best AI SEO Tools in 2026: 10 Tools Compared",
  },
  description:
    "Compare the best AI SEO tools for content writing, keyword research, optimization, technical SEO, and growth in 2026.",
  alternates: {
    canonical: `${siteDetails.siteUrl}/best-ai-seo-tools-2026`,
  },
  openGraph: {
    title: "Best AI SEO Tools in 2026: 10 Tools Compared",
    description:
      "Compare the best AI SEO tools for content writing, keyword research, optimization, technical SEO, and growth in 2026.",
    url: `${siteDetails.siteUrl}/best-ai-seo-tools-2026`,
    type: "article",
    modifiedTime: `${roundupMeta.lastUpdated}T00:00:00.000Z`,
  },
};

export default function BestAiSeoTools2026Page() {
  const rankedTools = rankingSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <Container className="pt-28 md:pt-36 pb-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Best AI SEO Tools 2026", url: "/best-ai-seo-tools-2026" },
        ])}
      />
      <JsonLd data={itemListSchema(rankedTools)} />
      <JsonLd data={faqSchema(faqs)} />
      <article className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Best AI SEO Tools in 2026: 10 Tools Compared
        </h1>
        <p className="text-foreground-accent text-lg mb-3">{roundupMeta.intro}</p>
        <p className="text-sm text-gray-500 mb-6">
          Last updated: {roundupMeta.lastUpdated}
        </p>

        <AffiliateDisclosure className="mb-10" />

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Quick Comparison Table</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left text-base">
              <thead className="bg-hero-background">
                <tr>
                  <th className="px-4 py-3 font-semibold">Tool</th>
                  <th className="px-4 py-3 font-semibold">Best For</th>
                  <th className="px-4 py-3 font-semibold">Pricing</th>
                  <th className="px-4 py-3 font-semibold">Rating</th>
                  <th className="px-4 py-3 font-semibold">Trial</th>
                </tr>
              </thead>
              <tbody>
                {rankedTools.map((tool) => (
                  <tr key={tool.slug} className="border-t border-gray-200">
                    <td className="px-4 py-3">
                      <Link
                        href={`/tools/${tool.slug}`}
                        className="font-semibold text-secondary hover:underline"
                      >
                        {tool.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-foreground-accent">
                      {tool.bestFor[0]}
                    </td>
                    <td className="px-4 py-3 text-foreground-accent">
                      {tool.pricing}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1">
                        <BsStarFill className="text-primary w-3.5 h-3.5" />
                        {tool.rating.toFixed(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-foreground-accent">
                      {tool.freeTrial ? "Yes" : "No"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Category Winners</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {awards.map((award) => {
              const tool = getToolBySlug(award.slug);
              if (!tool) return null;
              return (
                <div
                  key={award.label}
                  className="bg-white rounded-xl border border-gray-200 p-5"
                >
                  <p className="text-sm text-secondary font-semibold mb-1">
                    {award.label}
                  </p>
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="text-xl font-bold hover:text-secondary"
                  >
                    {tool.name}
                  </Link>
                  <p className="text-foreground-accent mt-2 text-base">
                    {tool.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="keyword-research"
          className="mb-12 scroll-mt-28"
        >
          <h2 className="text-3xl font-bold mb-4">
            Best for Keyword Research
          </h2>
          <p className="text-foreground-accent mb-4">
            If discovery is the bottleneck, start with Ahrefs or Semrush for depth,
            and add LowFruits when you need weak-SERP opportunities on newer sites.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-foreground-accent">
            <li>
              <Link href="/tools/ahrefs" className="text-secondary hover:underline">
                Ahrefs
              </Link>{" "}
              — strongest research UX for links and content gaps.
            </li>
            <li>
              <Link href="/tools/semrush" className="text-secondary hover:underline">
                Semrush
              </Link>{" "}
              — broader suite if research is only one part of your workflow.
            </li>
            <li>
              <Link href="/tools/lowfruits" className="text-secondary hover:underline">
                LowFruits
              </Link>{" "}
              — specialist for low-competition wins.
            </li>
          </ul>
        </section>

        <section
          id="content-optimization"
          className="mb-12 scroll-mt-28"
        >
          <h2 className="text-3xl font-bold mb-4">
            Best for Content Optimization
          </h2>
          <p className="text-foreground-accent mb-4">
            For SERP-aligned writing, Surfer leads on polish; Frase wins on brief
            speed; NeuronWriter wins on price.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-foreground-accent">
            <li>
              <Link
                href="/tools/surfer-seo"
                className="text-secondary hover:underline"
              >
                Surfer SEO
              </Link>{" "}
              — best overall optimizer for scaling content teams.
            </li>
            <li>
              <Link href="/tools/frase" className="text-secondary hover:underline">
                Frase
              </Link>{" "}
              — research-to-brief workflow at a mid-market price.
            </li>
            <li>
              <Link
                href="/tools/neuronwriter"
                className="text-secondary hover:underline"
              >
                NeuronWriter
              </Link>{" "}
              — best budget NLP scoring option.
            </li>
          </ul>
        </section>

        <section
          id="free-and-budget"
          className="mb-12 scroll-mt-28"
        >
          <h2 className="text-3xl font-bold mb-4">
            Best Free and Budget AI SEO Tools
          </h2>
          <p className="text-foreground-accent mb-4">
            Start cheap, prove the workflow, then upgrade. These options give the
            most leverage before you pay suite prices.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-foreground-accent">
            <li>
              <Link
                href="/tools/neuronwriter"
                className="text-secondary hover:underline"
              >
                NeuronWriter
              </Link>{" "}
              — affordable paid optimizer with strong scoring.
            </li>
            <li>
              <Link
                href="/tools/lowfruits"
                className="text-secondary hover:underline"
              >
                LowFruits
              </Link>{" "}
              — budget keyword opportunity finder.
            </li>
            <li>
              <Link
                href="/tools/rank-math"
                className="text-secondary hover:underline"
              >
                Rank Math
              </Link>{" "}
              — generous free WordPress SEO plugin with AI helpers.
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">How We Ranked</h2>
          <ol className="list-decimal pl-5 space-y-3 text-foreground-accent">
            {roundupMeta.rankingCriteria.map((criterion) => (
              <li key={criterion}>{criterion}</li>
            ))}
          </ol>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Tool Reviews</h2>
          <div className="space-y-8">
            {rankedTools.map((tool, index) => {
              const override = reviewOverrides[tool.slug];
              return (
                <div
                  key={tool.slug}
                  className="bg-white rounded-xl border border-gray-200 p-6"
                >
                  <h3 className="text-2xl font-bold mb-2">
                    {index + 1}. {tool.name}
                  </h3>
                  <p className="text-foreground-accent mb-4">
                    {override?.verdict ||
                      tool.longDescription ||
                      tool.description}
                  </p>
                  {override && (
                    <div className="space-y-2 mb-4 text-foreground-accent">
                      <p>
                        <span className="font-semibold text-foreground">
                          Who it&apos;s for:
                        </span>{" "}
                        {override.whoItsFor}
                      </p>
                      <p>
                        <span className="font-semibold text-foreground">
                          Who should skip:
                        </span>{" "}
                        {override.whoShouldSkip}
                      </p>
                      <p>
                        <span className="font-semibold text-foreground">
                          Pricing:
                        </span>{" "}
                        {override.pricingNote}
                      </p>
                    </div>
                  )}
                  {!override && (
                    <>
                      <p className="mb-2">
                        <span className="font-semibold">Pricing:</span>{" "}
                        {tool.pricing}
                      </p>
                      <p className="mb-4">
                        <span className="font-semibold">Best for:</span>{" "}
                        {tool.bestFor.join(", ")}
                      </p>
                    </>
                  )}
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="text-black bg-primary hover:bg-primary-accent px-5 py-2 rounded-full transition-colors"
                    >
                      Full review
                    </Link>
                    <a
                      href={tool.affiliateUrl || tool.websiteUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener"
                      className="bg-hero-background hover:bg-gray-200 px-5 py-2 rounded-full transition-colors"
                    >
                      Visit website
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">How to Choose an AI SEO Tool</h2>
          <ol className="list-decimal pl-5 space-y-3 text-foreground-accent">
            <li>
              Start with your primary job: keyword research, content optimization,
              writing, or technical audits.
            </li>
            <li>
              Match budget to depth — all-in-one suites cost more but replace
              multiple tools.
            </li>
            <li>
              Prefer tools with free trials so you can test real workflows before
              paying.
            </li>
            <li>
              Check integrations with your CMS, Google Docs, and analytics stack.
            </li>
            <li>
              Use our{" "}
              <Link
                href="/free/seo-brief-generator"
                className="text-secondary hover:underline"
              >
                free SEO Brief Generator
              </Link>{" "}
              to validate content workflows before buying.
            </li>
          </ol>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">FAQ</h2>
          <div className="space-y-5">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-gray-200 pb-5">
                <h3 className="text-xl font-semibold mb-2">{faq.question}</h3>
                <p className="text-foreground-accent">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Related Links</h2>
          <ul className="space-y-2 text-foreground-accent">
            <li>
              <Link href="/tools" className="text-secondary hover:underline">
                Full AI SEO tools directory
              </Link>{" "}
              ({tools.length} tools)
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
              <Link
                href="/tools/semrush"
                className="text-secondary hover:underline"
              >
                Semrush review
              </Link>
            </li>
            <li>
              <Link
                href="/tools/surfer-seo"
                className="text-secondary hover:underline"
              >
                Surfer SEO review
              </Link>
            </li>
            <li>
              <Link
                href="/tools/neuronwriter"
                className="text-secondary hover:underline"
              >
                NeuronWriter review
              </Link>
            </li>
          </ul>
        </section>

        <AffiliateDisclosure className="mb-8" />
      </article>

      <CTA />
    </Container>
  );
}
