import { MetadataRoute } from "next";

import { siteDetails } from "@/data/siteDetails";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteDetails.siteUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
