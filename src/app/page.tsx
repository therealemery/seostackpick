import Hero from "@/components/Hero";
import Container from "@/components/Container";
import Section from "@/components/Section";
import Categories from "@/components/Categories";
import ContentGuides from "@/components/ContentGuides";
import ToolCard from "@/components/ToolCard";
import CTA from "@/components/CTA";
import AffiliateDisclosure from "@/components/AffiliateDisclosure";
import { getFeaturedTools } from "@/data/tools";

const HomePage: React.FC = () => {
  const featuredTools = getFeaturedTools().slice(0, 8);

  return (
    <>
      <Hero />
      <Container>
        <Section
          id="categories"
          title="Browse by Category"
          description="Explore AI SEO tools by the job you need done."
        >
          <Categories />
        </Section>

        <Section
          id="featured-tools"
          title="Featured AI SEO Tools"
          description="Hand-picked platforms for content, research, optimization, and growth."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </Section>

        <Section
          id="guides"
          title="Content Guides"
          description="In-depth roundups and comparisons to help you choose faster."
        >
          <ContentGuides />
        </Section>

        <AffiliateDisclosure className="mb-8" />

        <CTA />
      </Container>
    </>
  );
};

export default HomePage;
