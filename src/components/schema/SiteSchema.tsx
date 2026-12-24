import { siteConfig } from "@/config/site";
import { personId, personRef, websiteId } from "@/lib/schema-ids";

/**
 * Site-wide JSON-LD structured data rendered once in the root layout.
 *
 * Includes:
 *   - Person — Utsav Kalathiya's professional identity
 *   - WebSite — enables search engines to understand the site's purpose
 *
 * Only real, verifiable information is included. No fabricated ratings,
 * addresses, certifications, or business details.
 */
export function SiteSchema() {
  const url = siteConfig.url;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    url,
    jobTitle: "Freelance Web Developer & Digital Marketer",
    description:
      "Independent web developer based in Surat, Gujarat, India. Builds business websites, landing pages, and custom web applications with React.js and the MERN stack (MongoDB, Express.js, React.js, Node.js), and runs Google Ads, Meta Ads and SEO for small businesses.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Surat",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    email: `mailto:${siteConfig.contact.email}`,
    telephone: siteConfig.contact.phone,
    knowsLanguage: ["en", "gu", "hi"],
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.github,
      siteConfig.social.googleBusiness,
      siteConfig.social.upwork,
      siteConfig.social.fiverr,
      siteConfig.social.instagram,
    ].filter(Boolean),
    knowsAbout: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MERN Stack",
      "JavaScript",
      "TypeScript",
      "Next.js",
      "REST API Development",
      "Full Stack Web Development",
      "Business Website Development",
      "Landing Page Development",
      "Custom Web Application Development",
      "Shopify",
      "Shopify Theme Development",
      "E-commerce Website Development",
      "Mobile App Development",
      "React Native",
      "Expo",
      "iOS App Development",
      "Android App Development",
      "Google Ads",
      "Meta Ads",
      "Facebook Advertising",
      "Instagram Advertising",
      "Search Engine Optimization",
      "Search Engine Marketing",
      "Local SEO",
      "Google Business Profile Optimization",
      "Digital Marketing",
    ],
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Website Development",
          description: "Custom business websites, landing pages, and web applications built with React.js and MERN stack for small businesses in Surat and across India.",
          url: `${url}/services/web-development`,
        },
        areaServed: [
          { "@type": "City", name: "Surat" },
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "Canada" },
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Shopify Development",
          description: "Shopify store setup, theme customisation and custom theme sections for small businesses and product brands.",
          url: `${url}/services/shopify-development`,
        },
        areaServed: [
          { "@type": "City", name: "Surat" },
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "Canada" },
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "App Development — iOS & Android",
          description: "Cross-platform mobile apps for iOS and Android built with React Native and Expo, with Node.js backends and Google Play and App Store submission.",
          url: `${url}/services/app-development`,
        },
        areaServed: [
          { "@type": "City", name: "Surat" },
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "Canada" },
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing — Google Ads, Meta Ads & SEO",
          description: "Google Ads management, Meta Ads (Facebook & Instagram) and local SEO / Google Business Profile optimisation for small businesses.",
          url: `${url}/services/digital-marketing`,
        },
        areaServed: [
          { "@type": "City", name: "Surat" },
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "Canada" },
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
      },
    ],
  };


  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    // Google uses this as the site name in search results (instead of the hosting domain).
    name: siteConfig.name,
    alternateName: [`${siteConfig.name} — ${siteConfig.title}`, siteConfig.brandMark],
    url,
    description: siteConfig.description,
    inLanguage: "en-IN",
    author: personRef,
    publisher: personRef,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
