import type { CSSProperties, ReactNode } from "react";
import { businessTypes, palettes, type Palette, type PreviewDesign } from "@/data/website-preview";
import { previewSites, type PreviewSite } from "@/data/preview-sites";
import { Art } from "./Art";
import { Scene } from "./Scene";
import { SiteScroller } from "./SiteScroller";
import { SiteSections } from "./SiteSections";
import { displayFont, pictureTile, pill, serifFont, siteTheme } from "./siteTheme";

type LayoutProps = {
  design: PreviewDesign;
  palette: Palette;
  phone: boolean;
  name: string;
  /** "Salon & beauty in Surat", or empty when no city was typed. */
  place: string;
  site: PreviewSite;
  /** The sections under the first screen. */
  children: ReactNode;
};

function MenuIcon({ color }: { color: string }) {
  return (
    <span className="grid shrink-0" style={{ gap: "0.3em", width: "1.7em" }}>
      {[0, 1, 2].map((i) => (
        <span key={i} style={{ height: "0.16em", background: color }} />
      ))}
    </span>
  );
}

function NavLinks({ site }: { site: PreviewSite }) {
  return site.sections
    .filter((section) => section.nav)
    .slice(0, 4)
    .map((section) => (
      <span key={section.id} data-go={section.id}>
        {section.nav}
      </span>
    ));
}

/** Modern, Bold and Elegant. The first screen changes with the business: see SiteHero. */
function ClassicLayout({ design, palette, phone, name, place, site, children }: LayoutProps) {
  const content = businessTypes[design.type];
  const { hero } = site;
  const bold = design.style === "bold";
  const elegant = design.style === "elegant";
  const panel = hero.layout === "panel";
  const poster = hero.layout === "poster";
  const center = hero.layout === "center";
  const stacked = phone || center || poster;
  const ink = bold ? "#ffffff" : palette.dark;
  const button = { ...pill, borderRadius: elegant ? 0 : bold ? "0.5em" : "99em" };
  const filled = { ...button, background: bold ? palette.pop : palette.main, color: bold ? palette.dark : "#ffffff" };
  const heroFilled = panel ? { ...button, background: palette.pop, color: palette.dark } : filled;
  const corner = elegant ? "0" : bold ? "1em" : "2.2em";
  const pictureRadius = hero.shape === "arch" ? "50em 50em 0 0" : hero.shape === "circle" ? "50%" : corner;
  const heroPalette = bold ? { ...palette, main: palette.pop, pop: palette.soft } : panel ? { ...palette, main: palette.pop, pop: palette.soft } : palette;

  const words = (
    <div className="min-w-0" style={{ textAlign: center ? "center" : "left" }}>
      {place ? (
        <div className="truncate" style={{ color: bold || panel ? palette.pop : palette.main, fontWeight: 700, marginBottom: "0.7em" }}>
          {place}
        </div>
      ) : null}
      <div
        style={{
          fontSize: phone ? "2.35em" : poster ? "7em" : center ? "4.7em" : "4.1em",
          lineHeight: poster ? 0.98 : 1.04,
          fontWeight: elegant ? 400 : 800,
          letterSpacing: "-0.035em",
          textTransform: bold ? "uppercase" : undefined,
          textWrap: "balance",
          fontFamily: elegant ? undefined : displayFont,
        }}
      >
        {content.headline}
      </div>
      <div
        className={poster && !phone ? "flex items-end justify-between" : ""}
        style={{ gap: "3em", marginTop: phone ? "0.9em" : "1.3em" }}
      >
        <div style={{ fontSize: phone ? "1.1em" : "1.3em", maxWidth: "30em", marginInline: center ? "auto" : undefined, opacity: 0.85 }}>{content.text}</div>
        <div className="flex flex-wrap" style={{ gap: "0.8em", marginTop: poster && !phone ? 0 : "1.6em", justifyContent: center ? "center" : undefined }}>
          <span data-go={site.start ?? "contact"} style={heroFilled}>{content.cta}</span>
          <span style={{ ...button, boxShadow: "inset 0 0 0 0.1em currentColor" }}>WhatsApp us</span>
        </div>
      </div>
    </div>
  );

  const picture = hero.arts ? (
    <div className="grid w-full grid-cols-3" style={{ gap: phone ? "0.6em" : "1em", alignItems: "end" }}>
      {hero.arts.map((art, index) => {
        const tile = pictureTile(index, palette);
        return (
          <div
            key={art}
            style={{
              background: tile.background,
              borderRadius: elegant ? 0 : "1.6em",
              padding: phone ? "0.5em" : "0.8em",
              height: phone ? ["8em", "10em", "7em"][index] : ["16em", "21em", "13em"][index],
            }}
          >
            <Art name={art} palette={tile.palette} />
          </div>
        );
      })}
    </div>
  ) : (
    <div
      className="w-full"
      style={{
        background: bold ? palette.main : panel ? "rgba(255,255,255,.12)" : palette.soft,
        borderRadius: pictureRadius,
        padding: hero.shape === "circle" ? "3.5em 4em" : "1em 1.5em 0.6em",
        height: phone ? (hero.shape === "circle" ? "20em" : "15em") : poster ? "22em" : center ? "21em" : "28em",
        width: hero.shape === "circle" ? (phone ? "20em" : "28em") : undefined,
        marginInline: "auto",
      }}
    >
      <Scene type={design.type} palette={heroPalette} />
    </div>
  );

  const bar = hero.bar ? (
    <div
      className={phone ? "grid" : "flex items-stretch"}
      style={{
        background: "#ffffff",
        color: palette.dark,
        borderRadius: elegant ? 0 : bold ? "0.6em" : "1.3em",
        padding: "0.7em",
        gap: "0.6em",
        boxShadow: "0 1.4em 3.4em -1.6em rgba(0,0,0,.45)",
        border: `0.08em solid ${palette.dark}22`,
      }}
    >
      {hero.bar.map((label) => (
        <span key={label} className="flex-1" style={{ padding: "0.5em 1.2em", borderRight: phone ? undefined : `0.08em solid ${palette.dark}22`, textAlign: "left" }}>
          <span className="block" style={{ fontWeight: 700 }}>{label}</span>
          <span className="block" style={{ opacity: 0.75 }}>Choose</span>
        </span>
      ))}
      <span data-go={site.start ?? "contact"} className="inline-flex items-center justify-center" style={{ ...button, background: palette.main, color: "#ffffff" }}>
        {content.cta}
      </span>
    </div>
  ) : null;

  return (
    <div style={{ background: bold ? palette.dark : "#ffffff", color: ink, fontFamily: elegant ? serifFont : undefined }}>
      <div
        className="flex items-center justify-between"
        style={{ padding: "1.3em var(--side)", gap: "1.5em", borderBottom: elegant ? `1px solid ${palette.soft}` : undefined }}
      >
        <span className="min-w-0 flex-1 truncate" style={{ fontSize: "1.5em", fontWeight: elegant ? 400 : 800, letterSpacing: "-0.02em" }}>
          {name}
        </span>
        {phone ? (
          <MenuIcon color={ink} />
        ) : (
          <span className="flex shrink-0 items-center" style={{ gap: "2em" }}>
            <NavLinks site={site} />
            <span data-go={site.start ?? "contact"} style={filled}>{content.cta}</span>
          </span>
        )}
      </div>

      <div style={{ padding: `${phone ? "1.2em" : "1.8em"} var(--side) ${phone ? "2.2em" : "4em"}` }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: stacked ? "minmax(0,1fr)" : hero.arts ? "minmax(0,1fr) minmax(0,1.15fr)" : "minmax(0,1.05fr) minmax(0,1fr)",
            gap: phone ? "1.7em" : center || poster ? "2.4em" : "3.4em",
            alignItems: "center",
            ...(panel
              ? { background: bold ? palette.main : palette.dark, color: "#ffffff", borderRadius: corner, padding: phone ? "1.6em 1.3em" : "3em 3.2em" }
              : {}),
          }}
        >
          {words}
          {center ? bar : null}
          {picture}
        </div>
        {bar && !center ? <div style={{ marginTop: phone ? "1.4em" : "2em" }}>{bar}</div> : null}
        {hero.facts ? (
          <div className="flex flex-wrap" style={{ gap: phone ? "0.5em 1.4em" : "0.8em 3em", marginTop: phone ? "1.5em" : "2em" }}>
            {hero.facts.map((fact) => (
              <span key={fact} className="inline-flex items-center" style={{ gap: "0.6em", fontWeight: 700, fontSize: phone ? "1em" : "1.15em" }}>
                <span style={{ width: "0.6em", height: "0.6em", borderRadius: elegant ? 0 : "50%", background: bold ? palette.pop : palette.main }} />
                {fact}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      {children}
    </div>
  );
}

/** Glow: a dark page lit by the chosen colours, with glass panels. */
function GlowLayout({ design, palette, phone, name, place, site, children }: LayoutProps) {
  const content = businessTypes[design.type];
  const glass: CSSProperties = { background: "rgba(255,255,255,.08)", border: "0.08em solid rgba(255,255,255,.16)" };
  const ground = [
    `radial-gradient(55% 42% at 12% 0%, ${palette.main}, transparent 72%)`,
    `radial-gradient(50% 40% at 92% 22%, ${palette.pop}99, transparent 70%)`,
    `radial-gradient(60% 40% at 50% 78%, ${palette.main}cc, transparent 72%)`,
    "#08080d",
  ].join(", ");

  return (
    <>
    <div style={{ background: ground, color: "#ffffff", padding: `${phone ? "1em" : "1.6em"} var(--side) ${phone ? "2.4em" : "4em"}` }}>
      <div className="flex items-center justify-between" style={{ ...glass, borderRadius: "99em", padding: phone ? "0.7em 1.2em" : "0.6em 0.7em 0.6em 1.8em", gap: "1.5em" }}>
        <span className="min-w-0 flex-1 truncate" style={{ fontSize: "1.35em", fontWeight: 800, letterSpacing: "-0.02em" }}>
          {name}
        </span>
        {phone ? (
          <MenuIcon color="#ffffff" />
        ) : (
          <span className="flex shrink-0 items-center" style={{ gap: "2em" }}>
            <NavLinks site={site} />
            <span data-go={site.start ?? "contact"} style={{ ...pill, background: "#ffffff", color: "#08080d" }}>{content.cta}</span>
          </span>
        )}
      </div>

      <div className="flex flex-col items-center text-center" style={{ paddingTop: phone ? "2em" : "3.2em" }}>
        {place ? (
          <span className="max-w-full truncate" style={{ ...glass, borderRadius: "99em", padding: "0.4em 1.2em", marginBottom: "1.2em" }}>
            {place}
          </span>
        ) : null}
        <div
          style={{
            fontSize: phone ? "2.7em" : "5.4em",
            lineHeight: 1,
            fontWeight: 800,
            letterSpacing: "-0.045em",
            fontFamily: displayFont,
            maxWidth: "11em",
            textWrap: "balance",
            paddingBottom: "0.12em",
            backgroundImage: `linear-gradient(100deg, #ffffff 35%, ${palette.pop})`,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          {content.headline}
        </div>
        <div style={{ fontSize: phone ? "1.1em" : "1.35em", marginTop: "0.9em", maxWidth: "32em", opacity: 0.82 }}>{content.text}</div>
        <div className="flex flex-wrap justify-center" style={{ gap: "0.8em", marginTop: "1.6em" }}>
          <span data-go={site.start ?? "contact"} style={{ ...pill, background: palette.pop, color: palette.dark, boxShadow: `0 0 2.4em ${palette.pop}88` }}>{content.cta}</span>
          <span style={{ ...pill, ...glass }}>WhatsApp us</span>
        </div>
      </div>

      <div className={phone ? "grid" : "grid grid-cols-[1fr_1.5fr_1fr] items-center"} style={{ gap: "1.2em", marginTop: phone ? "2em" : "2.4em" }}>
        {phone ? null : (
          <div className="grid" style={{ gap: "1.2em" }}>
            {[content.services[0], content.services[1]].map((service) => (
              <span key={service} style={{ ...glass, borderRadius: "1.4em", padding: "1.5em", fontSize: "1.1em", fontWeight: 700 }}>
                {service}
              </span>
            ))}
          </div>
        )}
        <div style={{ ...glass, borderRadius: "2em", padding: "1em", height: phone ? "15em" : "22em", boxShadow: `0 1em 5em ${palette.main}` }}>
          <Scene type={design.type} palette={{ ...palette, main: palette.pop, pop: "#ffffff", dark: palette.main === "#1b1b1d" ? "#4a4a50" : palette.main }} />
        </div>
        <div className="grid" style={{ gap: "1.2em" }}>
          {(phone ? content.services : [content.services[2], content.band]).map((service) => (
            <span key={service} style={{ ...glass, borderRadius: "1.4em", padding: phone ? "1em 1.2em" : "1.5em", fontSize: "1.1em", fontWeight: 700 }}>
              {service}
            </span>
          ))}
        </div>
      </div>
    </div>
    {children}
    </>
  );
}

/** Bento: everything in rounded tiles of different sizes. */
function BentoLayout({ design, palette, phone, name, place, site, children }: LayoutProps) {
  const content = businessTypes[design.type];
  const tile: CSSProperties = { borderRadius: phone ? "1.5em" : "2em", padding: phone ? "1.4em" : "2em", overflow: "hidden" };
  const small = [
    { background: palette.pop, color: palette.dark },
    { background: palette.dark, color: "#ffffff" },
    { background: "#ffffff", color: palette.dark },
  ];

  return (
    <div style={{ background: palette.soft, color: palette.dark, padding: phone ? "0.8em" : "1.6em max(1.6em, calc(var(--side) - 2.4em))" }}>
      <div className={phone ? "grid" : "grid grid-cols-12"} style={{ gap: phone ? "0.7em" : "1.1em" }}>
        <div className="col-span-full flex items-center justify-between" style={{ ...tile, background: "#ffffff", padding: phone ? "0.9em 1.3em" : "0.8em 0.9em 0.8em 2em", gap: "1.5em" }}>
          <span className="min-w-0 flex-1 truncate" style={{ fontSize: "1.45em", fontWeight: 800, letterSpacing: "-0.02em" }}>
            {name}
          </span>
          {phone ? (
            <MenuIcon color={palette.dark} />
          ) : (
            <span className="flex shrink-0 items-center" style={{ gap: "2em" }}>
              <NavLinks site={site} />
              <span data-go={site.start ?? "contact"} style={{ ...pill, borderRadius: "1.3em", background: palette.main, color: "#ffffff" }}>{content.cta}</span>
            </span>
          )}
        </div>

        <div className={`flex flex-col justify-between ${phone ? "" : "col-span-7"}`} style={{ ...tile, background: "#ffffff", padding: phone ? "1.5em" : "2.8em", minHeight: phone ? undefined : "32em", gap: "1.6em" }}>
          <div>
            {place ? (
              <span className="inline-block max-w-full truncate" style={{ background: palette.soft, borderRadius: "99em", padding: "0.35em 1.1em", fontWeight: 700, marginBottom: "1em" }}>
                {place}
              </span>
            ) : null}
            <div style={{ fontSize: phone ? "2.4em" : "4.5em", lineHeight: 1, fontWeight: 800, letterSpacing: "-0.045em", fontFamily: displayFont, textWrap: "balance" }}>
              {content.headline}
            </div>
            <div style={{ fontSize: phone ? "1.1em" : "1.3em", marginTop: "1em", maxWidth: "26em", opacity: 0.8 }}>{content.text}</div>
          </div>
          <div className="flex flex-wrap" style={{ gap: "0.8em" }}>
            <span data-go={site.start ?? "contact"} style={{ ...pill, background: palette.dark, color: "#ffffff" }}>{content.cta}</span>
            <span style={{ ...pill, background: palette.soft }}>WhatsApp us</span>
          </div>
        </div>
        <div className={phone ? "" : "col-span-5"} style={{ ...tile, background: palette.main, height: phone ? "15em" : undefined }}>
          <Scene type={design.type} palette={{ ...palette, main: palette.pop, pop: palette.soft }} />
        </div>

        <div className={phone ? "grid grid-cols-2" : "col-span-full grid grid-cols-4"} style={{ gap: phone ? "0.7em" : "1.1em" }}>
          {content.services.map((service, index) => (
            <div key={service} className="flex flex-col justify-between" style={{ ...tile, ...small[index], minHeight: phone ? "8em" : "16em", gap: "1em" }}>
              <span style={{ width: "2.4em", height: "2.4em", borderRadius: index === 1 ? "99em" : "0.7em", background: index === 1 ? palette.pop : palette.main }} />
              <span style={{ fontSize: phone ? "1.15em" : "1.5em", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em" }}>{service}</span>
            </div>
          ))}
          <div className="flex items-end" style={{ ...tile, background: palette.main, color: "#ffffff" }}>
            <span style={{ fontSize: phone ? "1.1em" : "1.4em", fontWeight: 800, lineHeight: 1.15 }}>{content.band}</span>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}

/** Magazine: the business name fills the page like a cover. */
function MagazineLayout({ design, palette, phone, name, place, site, children }: LayoutProps) {
  const content = businessTypes[design.type];
  // Keeps the name on one line: fewer letters, larger type.
  const width = phone ? 21.4 : 69;
  const nameSize = Math.min(phone ? 7 : 15, Math.max(phone ? 2 : 4, width / (name.length * 0.6)));
  const rule = `0.1em solid ${palette.dark}`;

  return (
    <div style={{ background: palette.soft, color: palette.dark }}>
    <div style={{ padding: "1.2em var(--side) 0" }}>
      <div className="flex items-center justify-between" style={{ gap: "2em", paddingBottom: "0.9em", borderBottom: rule }}>
        <span className="min-w-0 flex-1 truncate" style={{ fontWeight: 700 }}>{place || content.label}</span>
        {phone ? (
          <MenuIcon color={palette.dark} />
        ) : (
          <span className="flex shrink-0" style={{ gap: "2em" }}>
            <NavLinks site={site} />
          </span>
        )}
      </div>
      <div
        className="overflow-hidden text-center whitespace-nowrap"
        style={{ fontSize: `${nameSize.toFixed(2)}em`, lineHeight: 1.05, fontWeight: 800, letterSpacing: "-0.055em", fontFamily: displayFont, paddingBlock: "0.06em" }}
      >
        {name}
      </div>
      <div className={phone ? "grid" : "grid grid-cols-[1.7fr_1fr]"} style={{ gap: phone ? "1.5em" : "2.4em" }}>
        <div style={{ background: palette.main, height: phone ? "18em" : "31em", padding: "1.5em" }}>
          <Scene type={design.type} palette={{ ...palette, main: palette.pop, pop: palette.soft }} />
        </div>
        <div className="flex flex-col justify-between" style={{ gap: "1.4em" }}>
          <div>
            <div style={{ fontSize: phone ? "2.2em" : "3em", lineHeight: 1.05, fontFamily: serifFont, letterSpacing: "-0.02em", textWrap: "balance" }}>
              {content.headline}
            </div>
            <div style={{ fontSize: "1.15em", marginTop: "0.9em" }}>{content.text}</div>
            <div className="inline-block" data-go={site.start ?? "contact"} style={{ ...pill, borderRadius: 0, background: palette.dark, color: "#ffffff", marginTop: "1.3em" }}>{content.cta}</div>
          </div>
          <div>
            {content.services.map((service) => (
              <div key={service} style={{ borderTop: rule, padding: "0.65em 0", fontSize: "1.25em", fontWeight: 700 }}>
                {service}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ background: palette.pop, color: palette.dark, marginTop: "1.6em", marginInline: "calc(-1 * var(--side))", padding: "1.3em var(--side)", fontSize: "1em" }}>
        <span style={{ fontSize: phone ? "1.3em" : "1.9em", fontWeight: 800, letterSpacing: "-0.02em" }}>{content.band}</span>
      </div>
    </div>
    {children}
    </div>
  );
}

const layouts = {
  modern: ClassicLayout,
  bold: ClassicLayout,
  elegant: ClassicLayout,
  glow: GlowLayout,
  bento: BentoLayout,
  magazine: MagazineLayout,
};

/**
 * A one-page website drawn for the visitor's business. Every size is in em, and 1em is a fixed share
 * of the frame's width, so the same page fits any frame without measuring it in JavaScript.
 * It is a picture, not page content: screen readers get one short description instead.
 *
 * `extent`: "top" draws the first screen and one section (for cropped frames), "full" draws every
 * section, and "page" does the same at normal reading size for the full-screen view.
 */
export function SiteMock({
  design,
  device,
  extent = "top",
}: {
  design: PreviewDesign;
  device: "desktop" | "phone";
  extent?: "top" | "full" | "page";
}) {
  const phone = device === "phone";
  const name = design.name.trim() || "Your Business";
  const city = design.city.trim();
  const Layout = layouts[design.style];
  const site = previewSites[design.type];
  const palette = palettes[design.color];
  const theme = siteTheme(design.style, palette);
  const footer = theme.surface("dark");
  const scale = phone ? "calc(100cqw / 24)" : "calc(100cqw / 75)";

  return (
    <div
      role="img"
      aria-label={`Preview of a ${device} website for ${name}${extent === "top" ? "" : `, with ${site.sections.map((section) => section.title.replace(/\.$/, "")).join(", ")}`}`}
      className="[container-type:inline-size]"
    >
      <div
        aria-hidden="true"
        data-nosnippet=""
        className="select-none text-left"
        style={
          {
            "--side": phone ? "1.4em" : "max(4em, calc((100cqw - 70em) / 2))",
            fontSize: extent === "page" ? `clamp(${phone ? "14px" : "12px"}, ${scale}, 18px)` : scale,
            lineHeight: 1.5,
            fontFamily: "var(--font-sans)",
            minHeight: phone ? "48em" : "60em",
          } as CSSProperties
        }
      >
        <Layout
          design={design}
          palette={palette}
          phone={phone}
          name={name}
          place={city ? `${businessTypes[design.type].label} in ${city}` : ""}
          site={site}
        >
          <SiteSections sections={extent === "top" ? site.sections.slice(0, 1) : site.sections} palette={palette} theme={theme} phone={phone} />
          {extent === "top" ? null : (
            <div
              className={phone ? "grid" : "flex items-center justify-between"}
              style={{
                background: footer.background,
                color: footer.color,
                gap: "1em 2em",
                padding: theme.tiles ? (phone ? "1.6em 1.3em" : "2.2em 3em") : `${phone ? "1.8em" : "2.4em"} var(--side)`,
                // Room for the bar at the bottom of the full-screen view.
                ...(extent === "page" ? { paddingBottom: "6.5em" } : {}),
                ...(theme.tiles ? { borderRadius: phone ? "1.5em" : "2em", marginTop: phone ? "0.7em" : "1.1em" } : {}),
              }}
            >
              <span className="min-w-0 truncate" style={{ fontSize: "1.4em", fontWeight: 800, letterSpacing: "-0.02em" }}>
                {name}
              </span>
              <span className="flex flex-wrap" style={{ gap: "0.4em 1.6em" }}>
                <NavLinks site={site} />
              </span>
              <span style={{ opacity: 0.8 }}>{city || "Your city"}</span>
            </div>
          )}
        </Layout>
      </div>
    </div>
  );
}

function webAddress(name: string): string {
  const slug = name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "");
  return `${slug.slice(0, 28) || "yourbusiness"}.com`;
}

type FrameProps = {
  design: PreviewDesign;
  /** Draws the whole website and lets people scroll inside the frame. */
  scroll?: boolean;
  className?: string;
};

/** The desktop preview inside a browser window. The window keeps one size, so changing style never moves the page. */
export function DesktopFrame({ design, sample = false, scroll = false, className = "" }: FrameProps & { /** Shows "Sample design" in place of a web address. */ sample?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-ink/15 bg-white shadow-[0_30px_60px_-30px_rgba(23,23,23,0.45)] ${className}`}
    >
      <div aria-hidden="true" data-nosnippet="" className="flex h-8 items-center gap-1.5 border-b border-line bg-ivory px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-peach" />
        <span className="h-2.5 w-2.5 rounded-full bg-lavender" />
        <span className="h-2.5 w-2.5 rounded-full bg-lime" />
        <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-white px-3 py-0.5 text-xs text-muted">{sample ? "Sample design" : webAddress(design.name)}</span>
      </div>
      {scroll ? (
        <SiteScroller label="Computer preview. Scroll to see the full website." resetKey={design.type} className="aspect-[5/4]">
          <SiteMock design={design} device="desktop" extent="full" />
        </SiteScroller>
      ) : (
        <div className="aspect-[5/4] overflow-hidden">
          <SiteMock design={design} device="desktop" />
        </div>
      )}
    </div>
  );
}

/** The phone preview. The page is cut off at the bottom of the screen, like a real phone. */
export function PhoneFrame({ design, scroll = false, className = "" }: FrameProps) {
  return (
    <div
      className={`aspect-[9/17.5] overflow-hidden rounded-[1.75rem] border-[6px] border-ink bg-white shadow-[0_30px_60px_-24px_rgba(23,23,23,0.6)] ${className}`}
    >
      {scroll ? (
        <SiteScroller label="Phone preview. Scroll to see the full website." resetKey={design.type} className="h-full">
          <SiteMock design={design} device="phone" extent="full" />
        </SiteScroller>
      ) : (
        <SiteMock design={design} device="phone" />
      )}
    </div>
  );
}
