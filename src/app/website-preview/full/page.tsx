import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { previewPath } from "@/data/website-preview";
import { FullSitePreview } from "@/components/preview/FullSitePreview";

const base = pageMetadata({
  title: "Your Website Preview",
  description: "A website idea made with the free website preview tool. Open it, share it or ask for it to be built.",
  path: previewPath,
});
const shareImage = { url: `${previewPath}/opengraph-image`, width: 1200, height: 630, alt: "See your website before you pay for it" };

/** A view of the tool, not a page for search results. */
export const metadata: Metadata = {
  ...base,
  alternates: undefined,
  robots: { index: false, follow: true },
  openGraph: { ...base.openGraph, images: [shareImage] },
  twitter: { ...base.twitter, images: [shareImage.url] },
};

export default function FullPreviewPage() {
  return <FullSitePreview />;
}
