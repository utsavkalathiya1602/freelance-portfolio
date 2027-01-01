import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "See your website before you pay for it";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function PreviewOpengraphImage() {
  const block = (width: number, height: number, background: string, radius = 12) => (
    <div style={{ width, height, background, borderRadius: radius, display: "flex" }} />
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#C8F169", color: "#171717", padding: 64, alignItems: "center", justifyContent: "space-between", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 520 }}>
          <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.04, letterSpacing: -3 }}>See your website before you pay for it.</div>
          <div style={{ fontSize: 30, marginTop: 28 }}>Type your business name. Free, no sign-up.</div>
          <div style={{ fontSize: 24, marginTop: 44, opacity: 0.75 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", width: 500, height: 420, background: "#ffffff", borderRadius: 24, overflow: "hidden", border: "3px solid #171717" }}>
          <div style={{ display: "flex", gap: 10, padding: 18, background: "#F7F5EF" }}>
            {block(16, 16, "#FFD5BE", 8)}
            {block(16, 16, "#D8CCFF", 8)}
            {block(16, 16, "#C8F169", 8)}
          </div>
          <div style={{ display: "flex", padding: 32, gap: 28 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 210 }}>
              <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.1, color: "#4a1226" }}>Your Business</div>
              {block(190, 14, "#e9c9d3")}
              {block(150, 14, "#e9c9d3")}
              {block(130, 42, "#c2335f", 21)}
            </div>
            {block(194, 190, "#c2335f", 28)}
          </div>
          <div style={{ display: "flex", gap: 18, padding: "0 32px" }}>
            {block(133, 70, "#fce8ee")}
            {block(133, 70, "#fce8ee")}
            {block(133, 70, "#fce8ee")}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
