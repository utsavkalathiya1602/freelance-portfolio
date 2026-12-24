import type { WebsiteProject } from "../types/project";

/**
 * Shopify stores I have built for clients.
 *
 * Content here describes what is visible on each live store. Screenshots are real captures
 * (see scripts/capture-screenshots.mts). Do not add sales, traffic or conversion figures
 * unless the client has confirmed them and agreed to them being published.
 */

const screenshotRoot = "portfolio/projects";

export const shopifyProjects: WebsiteProject[] = [
  {
    kind: "website",
    platform: "shopify",
    slug: "muhaave",
    title: "Muhaave",
    businessName: "MUHAAVE",
    industry: "Fashion · Women's ethnic wear",
    location: { country: "India" },
    projectType: "Shopify store · Client project",
    summary:
      "A Shopify store I built for a women's ethnic wear brand in India, with custom theme sections and over 1,400 products to shop by price, fabric or category.",
    services: ["Shopify store development", "Theme customisation", "Custom theme sections"],
    featured: true,
    nature: "client",
    overview:
      "Muhaave sells kurtas, suit sets, co-ord sets, anarkalis and plus size ethnic wear online across India. I built the store on Shopify, starting from Shopify's Horizon theme and adding sections made for the brand, so the homepage tells its story while products, stock, cart and checkout stay on Shopify.",
    goals: [
      "Help shoppers find the right piece in a catalogue of over 1,400 products",
      "Give the brand its own look instead of a standard theme",
      "Make browsing and buying comfortable on a phone",
      "Give shoppers an easy way to ask a question before they buy",
    ],
    approach: [
      "Several ways into the catalogue: by category, price, fabric and occasion, with filters and sorting on collection pages.",
      "Theme sections made for Muhaave, with arched collection frames, the brand's plum and blush colours, and its own type style.",
      "A category strip that stays within reach on phones, two-column product grids, and filter and sort buttons at the bottom of the screen.",
      "A WhatsApp chat button on every page, and a cart drawer so shoppers can keep browsing.",
    ],
    contributions: [
      "Building the storefront on Shopify, based on the Horizon theme",
      "Custom homepage sections, including the banner slider, collection slider, shop by price, shop by fabric, festive edit and “from fabric to finished suit” story",
      "The announcement bar, category strip, collection page banner, footer and newsletter pop-up",
      "The WhatsApp chat button and the Instagram section",
      "The responsive layout for phones, tablets and desktops",
    ],
    sections: [
      { name: "Homepage", description: "Banner slider, collections, new arrivals, festive edit and the story of how a suit is made." },
      { name: "Shop by price and fabric", description: "Quick links such as under ₹699 or pure cotton, for shoppers who start with a budget or a material." },
      { name: "Collection pages", description: "Product count, related collections, and filters for availability, price, category and fabric." },
      { name: "Product pages", description: "Size choice, discount shown clearly, delivery time, specifications and recommended products." },
      { name: "Search and cart", description: "Search suggestions as you type, and a cart drawer that opens without leaving the page." },
      { name: "Help and policies", description: "Contact page, customer account, and shipping, refund and privacy policies." },
    ],
    features: [
      "Custom theme sections built for the brand",
      "Shop by category, price, fabric and occasion",
      "Filters and sorting on collections of hundreds of products",
      "Search with suggestions",
      "Cart drawer and Shopify checkout",
      "WhatsApp chat button on every page",
      "Newsletter sign-up with a first-order offer",
      "Mobile-first layout with bottom filter and sort buttons",
    ],
    stack: [
      { label: "Platform", items: ["Shopify", "Horizon theme"] },
      { label: "Storefront", items: ["Liquid", "HTML & CSS", "JavaScript"] },
      { label: "Customer contact", items: ["WhatsApp chat", "Email sign-up"] },
    ],
    outcome: [
      "Live at muhaave.com and open for orders across India",
      "Over 1,400 products listed when I last checked in December 2026",
      "Sales and traffic figures belong to the client, so they aren't published here",
    ],
    role: "Shopify developer",
    accent: "#EADFEA",
    screenshots: [
      {
        publicId: `${screenshotRoot}/muhaave/desktop-home`,
        device: "desktop",
        alt: "Muhaave Shopify store homepage with a category menu and a large co-ord sets banner",
        caption: "Homepage with category strip and banner slider",
      },
      {
        publicId: `${screenshotRoot}/muhaave/desktop-collections`,
        device: "desktop",
        alt: "Muhaave collections slider showing kurta sets, kurtas, suit sets and co-ord sets in arched frames",
        caption: "Custom collection slider in arched frames",
      },
      {
        publicId: `${screenshotRoot}/muhaave/desktop-collection-page`,
        device: "desktop",
        alt: "Muhaave suit sets collection page with filters for availability, price and category beside the products",
        caption: "Collection page with filters and related collections",
      },
      {
        publicId: `${screenshotRoot}/muhaave/desktop-price`,
        device: "desktop",
        alt: "Muhaave Shop by Price section with links to products under ₹699 and under ₹999",
        caption: "Shop by price, for shoppers with a budget in mind",
      },
      {
        publicId: `${screenshotRoot}/muhaave/mobile-home`,
        device: "mobile",
        alt: "Muhaave Shopify store homepage on a mobile phone",
        caption: "Mobile homepage",
      },
      {
        publicId: `${screenshotRoot}/muhaave/mobile-collection`,
        device: "mobile",
        alt: "Muhaave suit sets collection on a mobile phone with filter and sort buttons at the bottom",
        caption: "Mobile collection with filter and sort",
      },
    ],
    liveUrl: "https://muhaave.com/",
  },
];
