import type { ServiceSlug } from "@/data/services";

/**
 * Client reviews shown in the "What clients say" sections.
 *
 * Only add real reviews, word for word, from clients who have agreed to be named on this site.
 * The sections stay hidden until at least one review is listed here.
 *
 * Example:
 * {
 *   quote: "Utsav built our website in two weeks and we started getting enquiries on WhatsApp straight away.",
 *   name: "Priya Shah",
 *   role: "Owner",
 *   business: "Example Studio",
 *   location: "Surat",
 *   service: "web-development",
 *   source: "Google review",
 *   sourceUrl: "https://g.page/r/...",
 * },
 */
export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  business?: string;
  location?: string;
  service: ServiceSlug;
  /** Where the review was originally posted, e.g. "Google review", "LinkedIn", "Upwork". */
  source?: string;
  /** Public link to the original review, if there is one. */
  sourceUrl?: string;
};

export const testimonials: Testimonial[] = [];

export function testimonialsFor(service?: ServiceSlug): Testimonial[] {
  return service ? testimonials.filter((t) => t.service === service) : testimonials;
}
