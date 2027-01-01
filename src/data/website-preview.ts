/** Content for the "See your website" tool. All of it is sample text shown inside the preview. */

export const businessTypes = {
  salon: {
    label: "Salon & beauty",
    headline: "Look good. Feel like yourself.",
    text: "Hair, skin and bridal looks by people who listen first.",
    cta: "Book a visit",
    services: ["Hair & styling", "Skin care", "Bridal looks"],
    band: "Choose a time that suits you",
  },
  clinic: {
    label: "Clinic & doctor",
    headline: "Care that takes time for you.",
    text: "See the doctor without the long wait. Book your time online.",
    cta: "Book appointment",
    services: ["Consultation", "Health check-up", "Follow-up care"],
    band: "Pick a day and we will confirm your time",
  },
  restaurant: {
    label: "Restaurant & cafe",
    headline: "Good food, made fresh today.",
    text: "Family recipes, warm service and a table waiting for you.",
    cta: "Reserve a table",
    services: ["Today's menu", "Family dining", "Home delivery"],
    band: "Save your table for tonight",
  },
  store: {
    label: "Shop & online store",
    headline: "Find something you will love.",
    text: "New arrivals every week, with easy ordering from your phone.",
    cta: "Shop now",
    services: ["New arrivals", "Best sellers", "Gift ideas"],
    band: "Order online and track it to your door",
  },
  gym: {
    label: "Gym & fitness",
    headline: "Get stronger every week.",
    text: "Friendly trainers, clear plans and a place you want to come back to.",
    cta: "Start a free trial",
    services: ["Strength training", "Group classes", "Personal coach"],
    band: "Try your first class with us",
  },
  hotel: {
    label: "Hotel & travel",
    headline: "Stay close to everything.",
    text: "Comfortable rooms, easy check-in and better prices when you book direct.",
    cta: "Check availability",
    services: ["Rooms & suites", "Dining", "Places nearby"],
    band: "Choose your dates and book direct",
  },
  events: {
    label: "Events & weddings",
    headline: "Your day, planned with care.",
    text: "Weddings, birthdays and company events, from first idea to last guest.",
    cta: "Plan my event",
    services: ["Weddings", "Birthdays", "Company events"],
    band: "Tell us your date and we will check it",
  },
  coaching: {
    label: "Coaching & education",
    headline: "Learn it well. Use it for life.",
    text: "Small batches, patient teachers and progress you can see.",
    cta: "Join a demo class",
    services: ["Courses", "Small batches", "Study support"],
    band: "Attend a demo class before you decide",
  },
} as const;

export const palettes = {
  forest: { label: "Green", main: "#1f6f50", dark: "#0f3527", soft: "#e4f1ea", pop: "#f4c95d" },
  ocean: { label: "Blue", main: "#1d5fd1", dark: "#0c2a5e", soft: "#e5eefc", pop: "#ffb454" },
  rose: { label: "Pink", main: "#c2335f", dark: "#4a1226", soft: "#fce8ee", pop: "#f6b8a0" },
  sunset: { label: "Orange", main: "#bf4312", dark: "#471a08", soft: "#fdeadf", pop: "#ffc45c" },
  violet: { label: "Purple", main: "#6b3fd4", dark: "#27135a", soft: "#eee8fc", pop: "#ff9fb2" },
  gold: { label: "Gold", main: "#86600f", dark: "#2e210a", soft: "#f7efdc", pop: "#d9a441" },
} as const;

export const previewStyles = { modern: "Modern", bold: "Bold", elegant: "Elegant" } as const;

export type BusinessType = keyof typeof businessTypes;
export type PaletteId = keyof typeof palettes;
export type PreviewStyle = keyof typeof previewStyles;
export type Palette = { label: string; main: string; dark: string; soft: string; pop: string };

export type PreviewDesign = {
  name: string;
  city: string;
  type: BusinessType;
  color: PaletteId;
  style: PreviewStyle;
};

export const previewPath = "/website-preview";
export const NAME_MAX = 40;
export const CITY_MAX = 30;
export const defaultDesign: PreviewDesign = { name: "", city: "", type: "salon", color: "rose", style: "modern" };

/**
 * The design is kept in the part of the address after "#". Browsers never send that part to a
 * server, so the names people type stay in their own browser unless they share the link.
 */
export function designToHash(design: PreviewDesign): string {
  const params = new URLSearchParams({ t: design.type, c: design.color, s: design.style });
  if (design.name.trim()) params.set("n", design.name.trim());
  if (design.city.trim()) params.set("p", design.city.trim());
  return params.toString();
}

/** Reads a shared design. Unknown values fall back to the defaults; null when there is no design. */
export function hashToDesign(hash: string): PreviewDesign | null {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const type = params.get("t") ?? "";
  const color = params.get("c") ?? "";
  const style = params.get("s") ?? "";
  const name = (params.get("n") ?? "").slice(0, NAME_MAX);
  if (!name && !Object.hasOwn(businessTypes, type)) return null;
  return {
    name,
    city: (params.get("p") ?? "").slice(0, CITY_MAX),
    type: Object.hasOwn(businessTypes, type) ? (type as BusinessType) : defaultDesign.type,
    color: Object.hasOwn(palettes, color) ? (color as PaletteId) : defaultDesign.color,
    style: Object.hasOwn(previewStyles, style) ? (style as PreviewStyle) : defaultDesign.style,
  };
}
