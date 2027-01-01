import { businessTypes, palettes, type Palette, type PreviewDesign } from "@/data/website-preview";
import { Scene } from "./Scene";

/**
 * A small homepage drawn for the visitor's business. Every size is in em, and 1em is a fixed share
 * of the frame's width, so the same page fits any frame without measuring it in JavaScript.
 * It is a picture, not page content: screen readers get one short description instead.
 */
export function SiteMock({ design, device }: { design: PreviewDesign; device: "desktop" | "phone" }) {
  const content = businessTypes[design.type];
  const palette: Palette = palettes[design.color];
  const phone = device === "phone";
  const bold = design.style === "bold";
  const elegant = design.style === "elegant";
  const name = design.name.trim() || "Your Business";
  const city = design.city.trim();
  const ground = bold ? palette.dark : "#ffffff";
  const ink = bold ? "#ffffff" : palette.dark;
  const radius = elegant ? 0 : bold ? "0.5em" : "99em";
  const button = { borderRadius: radius, padding: "0.8em 1.5em", fontWeight: 700, whiteSpace: "nowrap" } as const;
  const filled = { ...button, background: bold ? palette.pop : palette.main, color: bold ? palette.dark : "#ffffff" };
  const side = phone ? "1.4em" : "4em";

  return (
    <div
      role="img"
      aria-label={`Preview of a ${device === "phone" ? "phone" : "desktop"} homepage for ${name}`}
      className="[container-type:inline-size]"
    >
      <div
        aria-hidden="true"
        className="select-none text-left"
        style={{
          fontSize: phone ? "calc(100cqw / 24)" : "calc(100cqw / 75)",
          lineHeight: 1.5,
          background: ground,
          color: ink,
          fontFamily: elegant ? "Georgia, 'Times New Roman', serif" : "var(--font-sans)",
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{ padding: `1.3em ${side}`, gap: "1.5em", borderBottom: elegant ? `1px solid ${palette.soft}` : undefined }}
        >
          <span
            className="min-w-0 flex-1 truncate"
            style={{ fontSize: "1.5em", fontWeight: elegant ? 400 : 800, letterSpacing: "-0.02em" }}
          >
            {name}
          </span>
          {phone ? (
            <span className="grid" style={{ gap: "0.3em", width: "1.7em" }}>
              {[0, 1, 2].map((i) => (
                <span key={i} style={{ height: "0.16em", background: ink }} />
              ))}
            </span>
          ) : (
            <span className="flex shrink-0 items-center" style={{ gap: "2em" }}>
              <span>Services</span>
              <span>About</span>
              <span>Contact</span>
              <span style={filled}>{content.cta}</span>
            </span>
          )}
        </div>

        <div
          className={phone || elegant ? "flex flex-col" : "grid grid-cols-[1.05fr_1fr] items-center"}
          style={{
            padding: `${phone ? "1.6em" : elegant ? "3em" : "2.5em"} ${side} ${phone ? "1.8em" : "3.5em"}`,
            gap: phone ? "1.6em" : "3em",
            textAlign: elegant ? "center" : "left",
            alignItems: elegant ? "center" : undefined,
          }}
        >
          <div className="min-w-0">
            {city ? (
              <div className="truncate" style={{ color: bold ? palette.pop : palette.main, fontWeight: 700, marginBottom: "0.7em" }}>
                {content.label} in {city}
              </div>
            ) : null}
            <div
              style={{
                fontSize: phone ? "2.35em" : "4.1em",
                lineHeight: 1.04,
                fontWeight: elegant ? 400 : 800,
                letterSpacing: "-0.035em",
                textTransform: bold ? "uppercase" : undefined,
                textWrap: "balance",
                fontFamily: elegant ? undefined : "var(--font-display)",
              }}
            >
              {content.headline}
            </div>
            <div
              style={{
                fontSize: phone ? "1.1em" : "1.3em",
                marginTop: "1em",
                maxWidth: "30em",
                marginInline: elegant ? "auto" : undefined,
                opacity: 0.8,
              }}
            >
              {content.text}
            </div>
            <div className="flex flex-wrap" style={{ gap: "0.8em", marginTop: "1.7em", justifyContent: elegant ? "center" : undefined }}>
              <span style={filled}>{content.cta}</span>
              <span style={{ ...button, boxShadow: "inset 0 0 0 0.1em currentColor" }}>WhatsApp us</span>
            </div>
          </div>
          <div
            className="w-full"
            style={{
              background: bold ? palette.main : palette.soft,
              borderRadius: elegant ? 0 : bold ? "1em" : "2.2em",
              padding: "1em 1.5em 0.6em",
              height: phone ? "15em" : elegant ? "20em" : "27em",
            }}
          >
            <Scene
              type={design.type}
              palette={bold ? { ...palette, main: palette.pop, pop: palette.soft } : palette}
            />
          </div>
        </div>

        <div style={{ background: bold ? "rgba(255,255,255,.06)" : palette.soft, padding: `${phone ? "1.8em" : "2.6em"} ${side}` }}>
          <div style={{ fontSize: phone ? "1.5em" : "2em", fontWeight: elegant ? 400 : 800, textAlign: elegant ? "center" : undefined }}>
            What we do
          </div>
          <div className={phone ? "grid" : "grid grid-cols-3"} style={{ gap: phone ? "0.8em" : "1.5em", marginTop: "1.2em" }}>
            {content.services.map((service, index) => (
              <div
                key={service}
                className="flex items-center"
                style={{
                  gap: "1em",
                  padding: "1.2em",
                  background: bold ? palette.dark : "#ffffff",
                  borderRadius: elegant ? 0 : bold ? "0.5em" : "1.2em",
                }}
              >
                <span
                  className="shrink-0"
                  style={{
                    width: "2.6em",
                    height: "2.6em",
                    borderRadius: elegant ? 0 : "0.8em",
                    background: index === 1 ? palette.pop : palette.main,
                  }}
                />
                <span style={{ fontSize: "1.2em", fontWeight: elegant ? 400 : 700 }}>{service}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className={phone ? "grid" : "flex items-center justify-between"}
          style={{ background: palette.main, color: "#ffffff", padding: `${phone ? "1.8em" : "2.2em"} ${side}`, gap: "1.2em" }}
        >
          <span style={{ fontSize: phone ? "1.4em" : "1.8em", fontWeight: elegant ? 400 : 800, lineHeight: 1.2 }}>{content.band}</span>
          <span style={{ ...button, background: "#ffffff", color: palette.dark, justifySelf: "start" }}>{content.cta}</span>
        </div>
      </div>
    </div>
  );
}

function webAddress(name: string): string {
  const slug = name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "");
  return `${slug.slice(0, 28) || "yourbusiness"}.com`;
}

/** The desktop preview inside a browser window. */
export function DesktopFrame({ design }: { design: PreviewDesign }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/15 bg-white shadow-[0_30px_60px_-30px_rgba(23,23,23,0.45)]">
      <div aria-hidden="true" className="flex h-8 items-center gap-1.5 border-b border-line bg-ivory px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-peach" />
        <span className="h-2.5 w-2.5 rounded-full bg-lavender" />
        <span className="h-2.5 w-2.5 rounded-full bg-lime" />
        <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-white px-3 py-0.5 text-xs text-muted">{webAddress(design.name)}</span>
      </div>
      <SiteMock design={design} device="desktop" />
    </div>
  );
}

/** The phone preview. The page is cut off at the bottom of the screen, like a real phone. */
export function PhoneFrame({ design }: { design: PreviewDesign }) {
  return (
    <div className="aspect-[9/17.5] overflow-hidden rounded-[1.75rem] border-[6px] border-ink bg-white shadow-[0_30px_60px_-24px_rgba(23,23,23,0.6)]">
      <SiteMock design={design} device="phone" />
    </div>
  );
}
