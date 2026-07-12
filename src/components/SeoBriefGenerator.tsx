"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

import AffiliateDisclosure from "@/components/AffiliateDisclosure";

type BriefResult = {
  searchIntent: string;
  recommendedTitle: string;
  suggestedH2s: string[];
  fullOutline: string[];
  faqIdeas: string[];
  metaTitle: string;
  metaDescription: string;
  internalLinkIdeas: string[];
};

function titleCase(input: string) {
  return input
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function detectIntent(keyword: string): string {
  const lower = keyword.toLowerCase();
  if (lower.startsWith("how to") || lower.includes("guide")) {
    return "Informational — the searcher wants a step-by-step explanation or tutorial.";
  }
  if (
    lower.includes("best") ||
    lower.includes("vs") ||
    lower.includes("alternative")
  ) {
    return "Commercial investigation — the searcher is comparing options before buying.";
  }
  if (
    lower.includes("buy") ||
    lower.includes("pricing") ||
    lower.includes("coupon")
  ) {
    return "Transactional — the searcher is ready to purchase or evaluate pricing.";
  }
  return "Informational / commercial mix — the searcher wants clarity and actionable recommendations.";
}

function generateBrief(
  keyword: string,
  country: string,
  audience: string,
  tone: string
): BriefResult {
  const pretty = titleCase(keyword.trim());
  const audienceLabel = audience || "SEO professionals";
  const toneLabel = tone || "practical and expert";
  const countryLabel = country || "United States";

  const suggestedH2s = [
    `What Is ${pretty}?`,
    `Why ${pretty} Matters in ${new Date().getFullYear()}`,
    `How to Get Started with ${pretty}`,
    `Best Practices for ${audienceLabel}`,
    `Common Mistakes to Avoid`,
    `Tools and Resources`,
    `Final Recommendations`,
  ];

  return {
    searchIntent: detectIntent(keyword),
    recommendedTitle: `${pretty}: A Practical Guide for ${audienceLabel}`,
    suggestedH2s,
    fullOutline: [
      `H1: ${pretty}: A Practical Guide for ${audienceLabel}`,
      `Introduction — define ${pretty} and who this guide is for (${audienceLabel} in ${countryLabel}).`,
      ...suggestedH2s.map((h2, i) => `H2 ${i + 1}: ${h2}`),
      "Conclusion — summarize key takeaways and next steps.",
      `Tone note: write in a ${toneLabel} voice with clear examples.`,
    ],
    faqIdeas: [
      `What is ${pretty}?`,
      `How does ${pretty} work?`,
      `Who should use ${pretty}?`,
      `What are the best tools for ${pretty}?`,
      `How long does it take to see results with ${pretty}?`,
    ],
    metaTitle: `${pretty} Guide (${new Date().getFullYear()}) | Tips for ${audienceLabel}`.slice(
      0,
      60
    ),
    metaDescription:
      `Learn ${pretty.toLowerCase()} with a clear outline, best practices, and actionable tips for ${audienceLabel.toLowerCase()} in ${countryLabel}.`.slice(
        0,
        155
      ),
    internalLinkIdeas: [
      "Link to your Best AI SEO Tools 2026 roundup",
      "Link to related tool review pages in your directory",
      "Link to your free SEO Brief Generator from the CTA",
      "Link to a beginner glossary or definitions page if available",
    ],
  };
}

export default function SeoBriefGenerator() {
  const [keyword, setKeyword] = useState("");
  const [country, setCountry] = useState("United States");
  const [audience, setAudience] = useState("SEO professionals");
  const [tone, setTone] = useState("practical and expert");
  const [result, setResult] = useState<BriefResult | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;
    setResult(generateBrief(keyword, country, audience, tone));
  };

  return (
    <>
      <form
        onSubmit={onSubmit}
        className="bg-white rounded-xl border border-gray-200 p-6 md:p-8 space-y-5 mb-10"
      >
        <div>
          <label htmlFor="keyword" className="block font-semibold mb-2">
            Keyword *
          </label>
          <input
            id="keyword"
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="e.g. best ai seo tools"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="country" className="block font-semibold mb-2">
              Country
            </label>
            <input
              id="country"
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label htmlFor="audience" className="block font-semibold mb-2">
              Audience
            </label>
            <input
              id="audience"
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label htmlFor="tone" className="block font-semibold mb-2">
              Tone
            </label>
            <input
              id="tone"
              type="text"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <button
          type="submit"
          className="text-black bg-primary hover:bg-primary-accent px-8 py-3 rounded-full transition-colors"
        >
          Generate Brief
        </button>
      </form>

      {result && (
        <div className="space-y-6 mb-10">
          <ResultBlock title="Search Intent" body={result.searchIntent} />
          <ResultBlock
            title="Recommended Title"
            body={result.recommendedTitle}
          />
          <ResultList title="Suggested H2s" items={result.suggestedH2s} />
          <ResultList title="Full Outline" items={result.fullOutline} />
          <ResultList title="FAQ Ideas" items={result.faqIdeas} />
          <ResultBlock title="Meta Title" body={result.metaTitle} />
          <ResultBlock title="Meta Description" body={result.metaDescription} />
          <ResultList
            title="Internal Link Ideas"
            items={result.internalLinkIdeas}
          />
        </div>
      )}

      <div className="bg-hero-background rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-bold mb-2">Need the right SEO stack?</h2>
        <p className="text-foreground-accent mb-4">
          After generating your brief, compare AI SEO tools that help with
          research, writing, and optimization.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/tools"
            className="text-black bg-primary hover:bg-primary-accent px-5 py-2 rounded-full transition-colors"
          >
            Browse tools
          </Link>
          <Link
            href="/best-ai-seo-tools-2026"
            className="bg-white border border-gray-200 hover:bg-gray-50 px-5 py-2 rounded-full transition-colors"
          >
            Best tools 2026
          </Link>
        </div>
      </div>

      <AffiliateDisclosure />
    </>
  );
}

function ResultBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-foreground-accent">{body}</p>
    </div>
  );
}

function ResultList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-xl font-bold mb-3">{title}</h2>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="text-foreground-accent list-disc ml-5">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
