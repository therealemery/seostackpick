import Link from "next/link";

import { categories } from "@/data/tools";

const categoryDescriptions: Record<string, string> = {
  "Content Writing": "AI writers and draft generators for SEO content.",
  "Keyword Research": "Find opportunities, gaps, and low-competition terms.",
  "Content Optimization": "Score and improve pages against top SERP results.",
  "Technical SEO": "Audits, crawlers, and on-site technical fixes.",
  "Internal Linking": "Discover link opportunities across your site.",
  "Rank Tracking": "Monitor rankings and competitive movement.",
};

const Categories: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {categories.map((category) => (
        <Link
          key={category}
          href="/tools"
          className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
        >
          <h3 className="text-xl font-semibold mb-2">{category}</h3>
          <p className="text-foreground-accent text-base">
            {categoryDescriptions[category]}
          </p>
        </Link>
      ))}
    </div>
  );
};

export default Categories;
