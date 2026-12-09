import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { blogTopics, listedBlogPosts } from "@/data/blog";
import { BlogHeroAside } from "@/components/blog/BlogHeroAside";
import { BlogList } from "@/components/blog/BlogList";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ContactCTA } from "@/components/home/ContactCTA";
import { BreadcrumbSchema } from "@/components/schema/BreadcrumbSchema";

const title = "Blog — Website, App, SEO & Marketing Guides";
const description =
  "Practical guides to websites, mobile apps, SEO, Google Ads, Meta Ads and AI search — for small business owners in India and around the world.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/blog",
  keywords: [
    "small business website guides",
    "mobile app development guides",
    "app development blog India",
    "website development blog",
    "Google Ads guides for small business",
    "SEO and AI search guides",
    "lead generation for small business",
    "website cost India",
    "local SEO India",
    "Meta Ads guides for small business",
    "landing page guides",
  ],
});

export default function BlogIndexPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Blog", path: "/blog" }]} />
      <PageHeader
        eyebrow="Blog"
        title="Guides for small businesses."
        description="Practical guides to websites, mobile apps, SEO, Google Ads, Meta Ads, landing pages and AI search — written for business owners in India and around the world, with India-specific pricing where it matters. Developer and technology articles are listed after the business guides."
        aside={<BlogHeroAside startHereSlug="website-traffic-no-leads" />}
      />

      <section id="articles" aria-label="Articles" className="py-14 sm:py-20">
        <Container>
          <BlogList posts={listedBlogPosts()} topics={blogTopics()} />
        </Container>
      </section>

      <ContactCTA
        heading="Have a question not answered here?"
        text="Send me a message describing your business and what you're trying to figure out. I'll reply with an honest answer."
      />
    </>
  );
}
