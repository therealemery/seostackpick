import type { Metadata } from "next";

import Container from "@/components/Container";
import { siteDetails } from "@/data/siteDetails";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${siteDetails.siteName}. Read the rules for using this AI SEO tools directory.`,
  alternates: {
    canonical: `${siteDetails.siteUrl}/terms`,
  },
};

export default function TermsPage() {
  return (
    <Container className="pt-28 md:pt-36 pb-16">
      <article className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
        <p className="text-foreground-accent mb-6">
          Last updated:{" "}
          {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Agreement</h2>
          <p>
            By accessing {siteDetails.siteName}, you agree to these Terms of
            Service. If you do not agree, please do not use the site.
          </p>
        </section>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Content Disclaimer</h2>
          <p>
            Reviews, rankings, pricing, and feature descriptions are provided for
            informational purposes. Tool details can change. Always verify pricing,
            plans, and features on the official vendor website before purchasing.
          </p>
        </section>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Affiliate Disclosure</h2>
          <p>
            Some links on this website are affiliate links. We may earn a commission
            if you purchase through those links, at no extra cost to you. This may
            influence which tools we feature, but we aim to keep recommendations
            honest and useful.
          </p>
        </section>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Free Tools</h2>
          <p>
            Our free SEO Brief Generator provides template-based output for
            educational and productivity use. Results are not guaranteed to improve
            rankings and should be reviewed by a human editor before publishing.
          </p>
        </section>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Limitation of Liability</h2>
          <p>
            The site and its content are provided &quot;as is&quot; without warranties of
            any kind. We are not liable for decisions you make based on information
            on this site or for third-party products you purchase.
          </p>
        </section>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Contact</h2>
          <p>
            Questions about these terms? Email{" "}
            <a
              href="mailto:hello@seostackpick.com"
              className="text-secondary hover:underline"
            >
              hello@seostackpick.com
            </a>
            .
          </p>
        </section>
      </article>
    </Container>
  );
}
