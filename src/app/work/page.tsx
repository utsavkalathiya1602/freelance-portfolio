import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { allWork, categoryOf, workCategories } from "@/data/work";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ProjectShowcaseList } from "@/components/projects/ProjectShowcaseList";
import { websiteProjects } from "@/data/projects";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ContactCTA } from "@/components/home/ContactCTA";
import { WorkHeroAside } from "@/components/page-heroes/WorkHeroAside";
import { WorkPageSchema } from "@/components/schema/WorkPageSchema";
import { FAQSection } from "@/components/services/FAQSection";
import { workFaqs } from "@/data/faqs";

const title = "Portfolio — Websites & Marketing Work";
const description =
  "Live websites for a dental clinic, a hotel and an event studio, team work on the ClinicQueue SaaS, and Google Ads for a store in Surat. Real projects only.";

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
        ) : (
          <ProjectGrid items={items} />
        ),
    };
  });

  return (
    <>
      <WorkPageSchema />
      <PageHeader
        eyebrow="Work"
        title="Real websites, live and in use."
        description="Websites I've designed and built for a dental clinic, a heritage hotel and an event planning studio, plus ClinicQueue — a clinic queue SaaS I work on as a developer in the team. Each one is live, with real screenshots and a link to try it yourself."
        aside={<WorkHeroAside />}
      >
      </PageHeader>

      <section aria-label="Projects" className="py-14 sm:py-20">
        <Container>
          <ProjectFilters groups={groups} />
        </Container>
      </section>

      <FAQSection faqs={workFaqs} description="About the projects shown here." />
      <ContactCTA />
    </>
  );
}
