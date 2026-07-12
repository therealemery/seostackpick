export type Tool = {
  name: string;
  slug: string;
  category: string;
  description: string;
  longDescription?: string;
  bestFor: string[];
  pricing: string;
  freeTrial: boolean;
  rating: number;
  websiteUrl: string;
  affiliateUrl?: string;
  features: string[];
  pros: string[];
  cons: string[];
  alternatives?: string[];
  featured?: boolean;
};

export const categories = [
  "Content Writing",
  "Keyword Research",
  "Content Optimization",
  "Technical SEO",
  "Internal Linking",
  "Rank Tracking",
] as const;

export const tools: Tool[] = [
  {
    name: "Semrush",
    slug: "semrush",
    category: "Keyword Research",
    description:
      "All-in-one SEO platform for keyword research, competitive analysis, content optimization, and rank tracking.",
    longDescription:
      "Semrush is one of the most complete SEO suites available. It covers keyword research, site audits, backlink analysis, content briefs, and competitive intelligence — making it a strong default choice for agencies and growth teams.",
    bestFor: ["Agencies", "In-house SEO teams", "Competitive research"],
    pricing: "From $139.95/mo",
    freeTrial: true,
    rating: 4.8,
    websiteUrl: "https://www.semrush.com/",
    affiliateUrl: "https://www.semrush.com/",
    features: [
      "Keyword Magic Tool",
      "Site Audit",
      "Position Tracking",
      "Content Marketing Platform",
      "Backlink Analytics",
      "AI Writing Assistant",
    ],
    pros: [
      "Extremely broad feature set",
      "Strong competitive intelligence",
      "Reliable keyword and SERP data",
    ],
    cons: [
      "Expensive for solo creators",
      "Steep learning curve",
      "Some AI features feel bolted on",
    ],
    alternatives: ["ahrefs", "se-ranking", "lowfruits"],
    featured: true,
  },
  {
    name: "Ahrefs",
    slug: "ahrefs",
    category: "Keyword Research",
    description:
      "Industry-leading SEO toolkit known for backlink data, keyword research, and content explorer.",
    longDescription:
      "Ahrefs is widely trusted for backlink analysis and keyword research. Its Content Explorer and Site Explorer make it especially useful for competitive content strategy and link-building research.",
    bestFor: ["Link building", "Keyword research", "Competitive analysis"],
    pricing: "From $129/mo",
    freeTrial: false,
    rating: 4.7,
    websiteUrl: "https://ahrefs.com/",
    affiliateUrl: "https://ahrefs.com/",
    features: [
      "Site Explorer",
      "Keywords Explorer",
      "Content Explorer",
      "Site Audit",
      "Rank Tracker",
      "AI Content Helper",
    ],
    pros: [
      "Excellent backlink index",
      "Clean, fast interface",
      "Strong content research tools",
    ],
    cons: [
      "No free trial on paid plans",
      "Pricing can add up quickly",
      "Less all-in-one marketing coverage than Semrush",
    ],
    alternatives: ["semrush", "se-ranking", "lowfruits"],
    featured: true,
  },
  {
    name: "Surfer SEO",
    slug: "surfer-seo",
    category: "Content Optimization",
    description:
      "AI-powered content optimization platform that helps you write pages that match top-ranking SERP patterns.",
    longDescription:
      "Surfer SEO analyzes top-ranking pages and turns SERP patterns into actionable content scores, outlines, and writing guidance. It is especially popular with content teams that want consistent on-page SEO quality.",
    bestFor: ["Content teams", "Bloggers", "On-page SEO"],
    pricing: "From $99/mo",
    freeTrial: true,
    rating: 4.6,
    websiteUrl: "https://surferseo.com/",
    affiliateUrl: "https://surferseo.com/",
    features: [
      "Content Editor",
      "AI Outline Builder",
      "SERP Analyzer",
      "Keyword Research",
      "Audit Tool",
      "Auto-Optimize",
    ],
    pros: [
      "Clear content scoring",
      "Strong SERP-based recommendations",
      "Useful for scaling content production",
    ],
    cons: [
      "Can encourage over-optimization",
      "Less useful for technical SEO",
      "Pricing rises with team seats",
    ],
    alternatives: ["frase", "neuronwriter", "clearscope"],
    featured: true,
  },
  {
    name: "Frase",
    slug: "frase",
    category: "Content Optimization",
    description:
      "AI research and content brief tool that turns SERP analysis into outlines, drafts, and optimization guidance.",
    longDescription:
      "Frase helps content marketers research topics quickly, generate briefs, and optimize drafts against competing pages. It is a strong option for teams that want research and writing support in one workflow.",
    bestFor: ["Content briefs", "SEO writers", "Agencies"],
    pricing: "From $45/mo",
    freeTrial: true,
    rating: 4.5,
    websiteUrl: "https://www.frase.io/",
    affiliateUrl: "https://www.frase.io/",
    features: [
      "SERP Research",
      "AI Briefs",
      "Content Optimization",
      "Answer Engine Optimization",
      "Topic Clustering",
      "AI Writing",
    ],
    pros: [
      "Affordable compared with premium optimizers",
      "Fast brief generation",
      "Good research-to-draft workflow",
    ],
    cons: [
      "AI writing quality varies",
      "Less depth than enterprise SEO suites",
      "UI can feel busy",
    ],
    alternatives: ["surfer-seo", "neuronwriter", "scalenut"],
    featured: true,
  },
  {
    name: "NeuronWriter",
    slug: "neuronwriter",
    category: "Content Optimization",
    description:
      "Budget-friendly AI content optimization tool with NLP scoring, outlines, and writing assistance.",
    longDescription:
      "NeuronWriter is a popular Surfer alternative for teams that want content optimization without enterprise pricing. It combines SERP analysis, NLP terms, outlines, and AI writing support.",
    bestFor: ["Budget-conscious teams", "Freelancers", "Content optimization"],
    pricing: "From $23/mo",
    freeTrial: true,
    rating: 4.4,
    websiteUrl: "https://neuronwriter.com/",
    affiliateUrl: "https://neuronwriter.com/",
    features: [
      "Content Editor",
      "NLP Recommendations",
      "AI Writer",
      "Content Planner",
      "Internal Linking Suggestions",
      "SERP Analysis",
    ],
    pros: [
      "Strong value for money",
      "Solid optimization scoring",
      "Useful internal linking ideas",
    ],
    cons: [
      "Interface is less polished",
      "Fewer integrations than Surfer",
      "Support quality can vary",
    ],
    alternatives: ["surfer-seo", "frase", "scalenut"],
    featured: true,
  },
  {
    name: "Clearscope",
    slug: "clearscope",
    category: "Content Optimization",
    description:
      "Premium content optimization platform focused on term coverage, readability, and editorial quality.",
    longDescription:
      "Clearscope is known for clean recommendations and strong editorial workflows. It is often chosen by content-led brands that care about quality as much as keyword coverage.",
    bestFor: ["Editorial teams", "Brand publishers", "Content quality"],
    pricing: "Custom pricing",
    freeTrial: true,
    rating: 4.6,
    websiteUrl: "https://www.clearscope.io/",
    affiliateUrl: "https://www.clearscope.io/",
    features: [
      "Content Grades",
      "Term Recommendations",
      "Inventory Reports",
      "Google Docs Integration",
      "Content Inventory",
      "Search Intent Insights",
    ],
    pros: [
      "Excellent editorial UX",
      "Trusted by content brands",
      "Clean, actionable recommendations",
    ],
    cons: [
      "Expensive",
      "Narrower feature set than all-in-one suites",
      "Less useful for technical SEO",
    ],
    alternatives: ["surfer-seo", "marketmuse", "frase"],
    featured: false,
  },
  {
    name: "MarketMuse",
    slug: "marketmuse",
    category: "Content Optimization",
    description:
      "AI content planning and optimization platform built around topical authority and content strategy.",
    longDescription:
      "MarketMuse helps teams plan content clusters, identify gaps, and optimize for topical authority. It is more strategy-oriented than simple content scoring tools.",
    bestFor: ["Content strategy", "Topical authority", "Enterprise teams"],
    pricing: "From $99/mo",
    freeTrial: true,
    rating: 4.3,
    websiteUrl: "https://www.marketmuse.com/",
    affiliateUrl: "https://www.marketmuse.com/",
    features: [
      "Topic Modeling",
      "Content Planning",
      "Competitive Content Analysis",
      "Personalized Difficulty",
      "Brief Generation",
      "Inventory Analysis",
    ],
    pros: [
      "Strong topical authority focus",
      "Useful for content roadmaps",
      "More strategic than basic optimizers",
    ],
    cons: [
      "Learning curve",
      "Can feel complex for solo bloggers",
      "Pricing may be high for small teams",
    ],
    alternatives: ["clearscope", "surfer-seo", "frase"],
    featured: false,
  },
  {
    name: "SE Ranking",
    slug: "se-ranking",
    category: "Rank Tracking",
    description:
      "Affordable all-in-one SEO platform with rank tracking, audits, keyword research, and competitor tools.",
    longDescription:
      "SE Ranking is a strong mid-market alternative to Semrush and Ahrefs. It covers the core SEO workflow at a more accessible price point, making it popular with freelancers and smaller agencies.",
    bestFor: ["Small agencies", "Freelancers", "Rank tracking"],
    pricing: "From $65/mo",
    freeTrial: true,
    rating: 4.5,
    websiteUrl: "https://seranking.com/",
    affiliateUrl: "https://seranking.com/",
    features: [
      "Rank Tracker",
      "Website Audit",
      "Keyword Research",
      "Competitor Analysis",
      "Backlink Checker",
      "AI Content Tools",
    ],
    pros: [
      "Good price-to-feature ratio",
      "Solid rank tracking",
      "Broad enough for most SEO workflows",
    ],
    cons: [
      "Data depth trails Semrush/Ahrefs in places",
      "UI can feel dense",
      "AI tools are secondary to core SEO features",
    ],
    alternatives: ["semrush", "ahrefs", "lowfruits"],
    featured: true,
  },
  {
    name: "Writesonic",
    slug: "writesonic",
    category: "Content Writing",
    description:
      "AI writing platform with SEO-focused article generation, briefs, and optimization features.",
    longDescription:
      "Writesonic combines AI article writing with SEO research and optimization. It is useful for teams that want to draft faster while still grounding content in search intent and SERP structure.",
    bestFor: ["AI writing", "Content teams", "Speed drafting"],
    pricing: "From $49/mo",
    freeTrial: true,
    rating: 4.3,
    websiteUrl: "https://writesonic.com/",
    affiliateUrl: "https://writesonic.com/",
    features: [
      "AI Article Writer",
      "SEO Checker",
      "Chatsonic",
      "Brand Voice",
      "Fact Checking",
      "Content Templates",
    ],
    pros: [
      "Fast draft generation",
      "SEO-aware writing workflows",
      "Multiple content formats",
    ],
    cons: [
      "Output still needs editing",
      "Not a full SEO suite",
      "Quality depends heavily on prompts",
    ],
    alternatives: ["jasper", "scalenut", "frase"],
    featured: true,
  },
  {
    name: "Jasper",
    slug: "jasper",
    category: "Content Writing",
    description:
      "Enterprise-ready AI writing assistant with brand voice controls and marketing content workflows.",
    longDescription:
      "Jasper is built for marketing teams that need consistent brand voice across blogs, ads, emails, and social content. It is less of a pure SEO suite and more of an AI content production platform.",
    bestFor: ["Marketing teams", "Brand voice", "Campaign content"],
    pricing: "From $69/mo",
    freeTrial: true,
    rating: 4.4,
    websiteUrl: "https://www.jasper.ai/",
    affiliateUrl: "https://www.jasper.ai/",
    features: [
      "Brand Voice",
      "AI App Studio",
      "Campaign Workflows",
      "Knowledge Base",
      "Collaboration Tools",
      "SEO Mode",
    ],
    pros: [
      "Strong brand voice controls",
      "Good for marketing teams",
      "Polished collaboration features",
    ],
    cons: [
      "Not a dedicated SEO research tool",
      "Can be pricey",
      "Needs SEO tooling alongside it",
    ],
    alternatives: ["writesonic", "scalenut", "frase"],
    featured: false,
  },
  {
    name: "LowFruits",
    slug: "lowfruits",
    category: "Keyword Research",
    description:
      "Keyword research tool focused on finding low-competition opportunities and weak SERPs.",
    longDescription:
      "LowFruits helps SEOs find keywords where weaker sites already rank. It is especially useful for newer sites and niche publishers looking for realistic ranking opportunities.",
    bestFor: ["New sites", "Niche SEO", "Low-competition keywords"],
    pricing: "From $29.99/mo",
    freeTrial: true,
    rating: 4.5,
    websiteUrl: "https://www.lowfruits.io/",
    affiliateUrl: "https://www.lowfruits.io/",
    features: [
      "Low-Competition Keyword Finder",
      "SERP Weakness Detection",
      "Bulk Keyword Analysis",
      "Competitor Gap Ideas",
      "Export Reports",
      "Opportunity Filters",
    ],
    pros: [
      "Great for finding easy wins",
      "Affordable",
      "Clear opportunity-focused workflow",
    ],
    cons: [
      "Narrower scope than full SEO suites",
      "Not ideal as your only SEO tool",
      "Less useful for enterprise reporting",
    ],
    alternatives: ["semrush", "ahrefs", "se-ranking"],
    featured: true,
  },
  {
    name: "Screaming Frog",
    slug: "screaming-frog",
    category: "Technical SEO",
    description:
      "Desktop website crawler for technical SEO audits, indexation issues, and on-page analysis.",
    longDescription:
      "Screaming Frog SEO Spider is a staple for technical SEO. It crawls sites deeply, surfaces broken links, redirects, metadata issues, and more — making it essential for audits.",
    bestFor: ["Technical audits", "Agencies", "Site migrations"],
    pricing: "Free / £259/year",
    freeTrial: true,
    rating: 4.8,
    websiteUrl: "https://www.screamingfrog.co.uk/seo-spider/",
    affiliateUrl: "https://www.screamingfrog.co.uk/seo-spider/",
    features: [
      "Website Crawling",
      "Broken Link Detection",
      "Redirect Mapping",
      "Metadata Analysis",
      "JavaScript Rendering",
      "Custom Extraction",
    ],
    pros: [
      "Industry standard for technical SEO",
      "Deep crawl control",
      "Excellent value",
    ],
    cons: [
      "Desktop app only",
      "Steep learning curve",
      "Not an AI writing or content tool",
    ],
    alternatives: ["semrush", "se-ranking", "ahrefs"],
    featured: false,
  },
  {
    name: "Rank Math",
    slug: "rank-math",
    category: "Technical SEO",
    description:
      "Popular WordPress SEO plugin with on-page analysis, schema, redirects, and AI content helpers.",
    longDescription:
      "Rank Math is one of the most feature-rich WordPress SEO plugins. It covers on-page SEO, schema markup, redirects, sitemaps, and increasingly AI-assisted content workflows.",
    bestFor: ["WordPress sites", "On-page SEO", "Schema markup"],
    pricing: "Free / From $7.99/mo",
    freeTrial: true,
    rating: 4.7,
    websiteUrl: "https://rankmath.com/",
    affiliateUrl: "https://rankmath.com/",
    features: [
      "On-Page SEO Analysis",
      "Schema Generator",
      "Redirect Manager",
      "XML Sitemaps",
      "Content AI",
      "Analytics Integration",
    ],
    pros: [
      "Generous free plan",
      "Excellent WordPress integration",
      "Strong schema support",
    ],
    cons: [
      "Only useful inside WordPress",
      "Not a full keyword research suite",
      "Pro features needed for advanced workflows",
    ],
    alternatives: ["semrush", "surfer-seo", "neuronwriter"],
    featured: false,
  },
  {
    name: "Scalenut",
    slug: "scalenut",
    category: "Content Writing",
    description:
      "AI SEO content platform for keyword planning, briefs, long-form writing, and optimization.",
    longDescription:
      "Scalenut aims to cover the full SEO content workflow — from keyword clustering and briefs to AI drafts and optimization. It is a practical option for teams that want writing and SEO guidance together.",
    bestFor: ["SEO content production", "Startups", "Content marketers"],
    pricing: "From $49/mo",
    freeTrial: true,
    rating: 4.2,
    websiteUrl: "https://www.scalenut.com/",
    affiliateUrl: "https://www.scalenut.com/",
    features: [
      "Cruise Mode Article Writer",
      "Keyword Planner",
      "SEO Content Briefs",
      "Content Optimizer",
      "Topical Maps",
      "AI Chat",
    ],
    pros: [
      "End-to-end content workflow",
      "Competitive pricing",
      "Useful for scaling blog production",
    ],
    cons: [
      "Writing quality needs human editing",
      "Less established than Surfer/Frase",
      "Feature depth varies by plan",
    ],
    alternatives: ["writesonic", "frase", "neuronwriter"],
    featured: false,
  },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function getFeaturedTools(): Tool[] {
  return tools.filter((tool) => tool.featured);
}

export function getToolsByCategory(category: string): Tool[] {
  return tools.filter((tool) => tool.category === category);
}

export function getAlternativeTools(tool: Tool): Tool[] {
  if (!tool.alternatives?.length) return [];
  return tool.alternatives
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is Tool => Boolean(t));
}
