"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

/** Drops everything after "#": the website preview keeps the visitor's business name there. */
function withoutHash(event: BeforeSendEvent): BeforeSendEvent {
  return { ...event, url: event.url.split("#")[0] };
}

export function SiteAnalytics() {
  return <Analytics beforeSend={withoutHash} />;
}
