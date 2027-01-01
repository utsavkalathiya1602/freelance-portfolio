import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { allWork, categoryOf, workCategories } from "@/data/work";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ProjectShowcaseList } from "@/components/projects/ProjectShowcaseList";
import { websiteProjects } from "@/data/projects";
import { shopifyProjects } from "@/data/shopify";
import { appProjects } from "@/data/apps";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ContactCTA } from "@/components/home/ContactCTA";
import { WorkHeroAside } from "@/components/page-heroes/WorkHeroAside";
import { WorkPageSchema } from "@/components/schema/WorkPageSchema";
import { FAQSection } from "@/components/services/FAQSection";
import { PreviewPromo } from "@/components/preview/PreviewPromo";
import { workFaqs } from "@/data/faqs";
import { BreadcrumbSchema } from "@/components/schema/BreadcrumbSchema";

const title = "Portfolio — Websites, Apps & Marketing Work";
const description =
  "Websites, a SaaS product and Android apps live on Google Play that I've built or worked on, plus Google Ads I manage in Surat. Try them yourself.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/work",
  keywords: [
    "freelance web developer portfolio Surat",
    "website development portfolio India",
    "dental clinic website developer",
    "hotel website developer India",
    "event management website developer Surat",
    "photography studio website developer",
    "MERN stack portfolio projects",
    "React.js website examples",
    "Android app developer portfolio",
    "mobile app portfolio India",
    "Shopify store portfolio India",
  ],
});

export default function WorkPage() {
  const groups = workCategories.map((category) => {
    const items = allWork.filter((item) => categoryOf(item) === category.id);
    return {
      id: category.id,
      label: category.label,
      description: category.description,
      count: items.length,
      content:
        category.id === "website" ? (
          <ProjectShowcaseList projects={websiteProjects} />
        ) : category.id === "shopify" ? (
          <ProjectShowcaseList projects={shopifyProjects} />
        ) : category.id === "app" ? (
          <ProjectShowcaseList projects={appProjects} />
        ) : (
          <ProjectGrid items={items} />
        ),
    };
  });

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Work", path: "/work" }]} />
      <WorkPageSchema />
      <PageHeader
        eyebrow="Work"
        title="Built to work. Ready to try."
        description="Explore a collection of web development projects showcasing my experience in building modern websites, full-stack applications, mobile apps and business-focused digital solutions. From SaaS platforms, a Shopify store and Android apps live on Google Play to responsive business websites, each project demonstrates my approach to functionality, user experience, and clean development. Explore live projects, view real screenshots, and try available demos."
        aside={<WorkHeroAside />}
      >
      </PageHeader>

      <section aria-label="Projects" className="py-14 sm:py-20">
        <Container>
          <ProjectFilters groups={groups} />
        </Container>
      </section>

      <PreviewPromo />
      <FAQSection faqs={workFaqs} description="About the projects shown here." />
      <ContactCTA />
    </>
  );
}
