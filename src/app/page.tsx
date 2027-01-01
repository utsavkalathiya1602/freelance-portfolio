import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/home/Hero";
import { ServicesSection } from "@/components/home/ServicesSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ProcessSection } from "@/components/home/ProcessSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { ProofStrip } from "@/components/home/ProofStrip";
import { ContactCTA } from "@/components/home/ContactCTA";
import { CalculatorPromo } from "@/components/home/CalculatorPromo";
import { PreviewPromo } from "@/components/preview/PreviewPromo";
import { HomePageSchema } from "@/components/schema/HomePageSchema";
import { FAQSection } from "@/components/services/FAQSection";
import { homeFaqs } from "@/data/faqs";

export const metadata: Metadata = pageMetadata({
  title: "Freelance Web Developer in Surat, India | Utsav Kalathiya",
  description:
    "Freelance web developer in Surat, India, working with clients worldwide: business websites, web and mobile apps, plus Google Ads, Meta Ads and SEO.",
  path: "/",
  overrideTitle: "Freelance Web Developer in Surat, India | Utsav Kalathiya",
  keywords: [
    "freelance web developer Surat",
    "freelance web developer India",
    "hire web developer India",
    "hire freelance web developer Surat",
    "MERN stack developer for hire",
    "React.js developer Surat",
    "website development for small businesses",
    "web developer for small business India",
    "freelance web developer India",
    "business website developer Surat Gujarat",
  ],
});


export default function HomePage() {
  return (
    <>
      <HomePageSchema />
      <Hero />
      <ProofStrip />
      <PreviewPromo />
      <ServicesSection />
      <CalculatorPromo />
      <FeaturedProjects />
      <Testimonials />
      <ProcessSection />
      <AboutPreview />
      <FAQSection faqs={homeFaqs} description="Quick answers before you get in touch." />
      <ContactCTA />
    </>
  );
}
