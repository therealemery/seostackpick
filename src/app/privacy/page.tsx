import type { Metadata } from "next";

import Container from "@/components/Container";
import { siteDetails } from "@/data/siteDetails";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${siteDetails.siteName}. Learn how we handle information on this AI SEO tools directory.`,
  alternates: {
    canonical: `${siteDetails.siteUrl}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <Container className="pt-28 md:pt-36 pb-16">
      <article className="max-w-3xl mx-auto prose prose-lg">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-foreground-accent mb-6">
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Overview</h2>
          <p>
            {siteDetails.siteName} (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates this
            website as an AI SEO tools directory and content resource. This Privacy
            Policy explains what information we may collect and how we use it.
          </p>
        </section>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Information We Collect</h2>
          <p>
            We may collect basic usage data such as pages visited, referring URLs,
            browser type, and approximate location through analytics tools. If you
            contact us by email, we collect the information you provide in that
            message.
          </p>
          <p>
            Our free SEO Brief Generator currently processes inputs in your browser
            and does not require an account. Do not submit sensitive personal data
            into the tool.
          </p>
        </section>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Cookies & Analytics</h2>
          <p>
            We may use cookies or similar technologies for analytics and site
            performance. You can control cookies through your browser settings.
          </p>
        </section>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Affiliate Links</h2>
          <p>
            Some links on this site are affiliate links. If you click them and make
            a purchase, we may earn a commission. Affiliate partners may use cookies
            to track referrals according to their own privacy policies.
          </p>
        </section>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Third-Party Sites</h2>
          <p>
            Our directory links to third-party tool websites. We are not responsible
            for the privacy practices of those sites. Please review their policies
            before providing personal information.
          </p>
        </section>

        <section className="mb-8 space-y-4 text-foreground-accent">
          <h2 className="text-2xl font-bold text-foreground">Contact</h2>
          <p>
            For privacy questions, email us at{" "}
            <a href="mailto:hello@seostackpick.com" className="text-secondary hover:underline">
              hello@seostackpick.com
            </a>
            .
          </p>
        </section>
      </article>
    </Container>
  );
}
