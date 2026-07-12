import { IMenuItem, ISocials } from "@/types";

export const footerDetails: {
  subheading: string;
  quickLinks: IMenuItem[];
  email: string;
  telephone: string;
  socials: ISocials;
  disclosure: string;
} = {
  subheading:
    "Discover, compare, and choose the best AI SEO tools for content, research, and growth.",
  quickLinks: [
    {
      text: "Tools Directory",
      url: "/tools",
    },
    {
      text: "Best AI SEO Tools 2026",
      url: "/best-ai-seo-tools-2026",
    },
    {
      text: "SEO Brief Generator",
      url: "/free/seo-brief-generator",
    },
    {
      text: "Privacy Policy",
      url: "/privacy",
    },
    {
      text: "Terms of Service",
      url: "/terms",
    },
  ],
  email: "hello@seostackpick.com",
  telephone: "",
  socials: {
    twitter: "https://twitter.com/",
    linkedin: "https://www.linkedin.com/",
  },
  disclosure:
    "Disclosure: Some links on this page may be affiliate links. We may earn a commission if you purchase through these links, at no extra cost to you.",
};
