import type { CSSProperties, ReactNode } from "react";
import { businessTypes, palettes, type Palette, type PreviewDesign } from "@/data/website-preview";
import type { PhotoName } from "@/data/preview-photos";
import { previewSites, type PreviewSite } from "@/data/preview-sites";
import { AppScreen } from "./AppScreen";
import { Photo } from "./Photo";
import { SiteScroller } from "./SiteScroller";
import { SiteSections } from "./SiteSections";
import { displayFont, pill, serifFont, siteTheme } from "./siteTheme";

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

/** The main picture: a photo, or the product screen for apps. */
function HeroPicture({ site, palette, phone, view }: { site: PreviewSite; palette: Palette; phone: boolean; view?: "home" | "tasks" }) {
  return site.hero.photo ? <Photo name={site.hero.photo} /> : <AppScreen palette={palette} view={view} phone={phone} />;
}

/** Every photo used further down the page. */
function sectionPhotos(site: PreviewSite): PhotoName[] {
  return site.sections.flatMap((section) => ("items" in section ? section.items : [section])).flatMap((item) => ("photo" in item && item.photo ? [item.photo] : []));
}

/** Modern, Bold and Elegant. The first screen changes with the business: see SiteHero. */
function ClassicLayout({ design, palette, phone, name, place, site, children }: LayoutProps) {
  const content = businessTypes[design.type];
  const { hero } = site;
  const bold = design.style === "bold";
  const elegant = design.style === "elegant";
  const cover = hero.layout === "cover";
  const card = hero.layout === "card";
  const app = hero.layout === "app";
  const edge = hero.layout === "edge" && !phone;
  const middle = app || (cover && hero.align === "center");
  const low = cover && hero.align === "bottom";
  const ink = bold ? "#ffffff" : palette.dark;
  const radius = elegant ? "0" : bold ? "0.4em" : "1.2em";
  const button = { ...pill, borderRadius: elegant ? 0 : bold ? "0.35em" : "99em" };
  const filled = { ...button, background: bold ? palette.pop : palette.main, color: bold ? palette.dark : "#ffffff" };
  // On a dark photo the main button is white or the bright colour, as the brand colour can be too dark to see.
  const coverButton = bold ? filled : { ...button, background: "#ffffff", color: palette.dark };

  const words = (
    <div className="min-w-0" style={{ textAlign: middle ? "center" : "left", maxWidth: cover && !middle ? "44em" : undefined, marginInline: middle ? "auto" : undefined }}>
      {place ? (
        <div className="truncate" style={{ color: cover ? "#ffffff" : bold ? palette.pop : palette.main, fontWeight: 600, marginBottom: "0.8em" }}>
          {place}
        </div>
      ) : null}
      <div
        style={{
          fontSize: phone ? "2.5em" : low ? "5.4em" : card ? "3.5em" : "4.5em",
          lineHeight: 1.06,
          fontWeight: elegant ? 400 : 700,
          letterSpacing: elegant ? "-0.015em" : "-0.03em",
          textTransform: bold ? "uppercase" : undefined,
          textWrap: "balance",
          fontFamily: elegant ? undefined : displayFont,
        }}
      >
        {content.headline}
      </div>
      <div style={{ fontSize: phone ? "1.1em" : "1.25em", maxWidth: "30em", marginInline: middle ? "auto" : undefined, marginTop: "1em", opacity: cover ? 0.95 : 0.82 }}>{content.text}</div>
      <div className="flex flex-wrap" style={{ gap: "0.8em", marginTop: "1.7em", justifyContent: middle ? "center" : undefined }}>
        <span data-go={site.start ?? "contact"} style={cover ? coverButton : filled}>{content.cta}</span>
        <span style={{ ...button, boxShadow: "inset 0 0 0 0.1em currentColor" }}>{app ? "Watch a demo" : "WhatsApp us"}</span>
      </div>
    </div>
  );

  const bar = hero.bar ? (
    <div
      className={phone ? "grid" : "flex items-stretch"}
      style={{ background: "#ffffff", color: palette.dark, borderRadius: radius, padding: "0.8em", gap: "0.4em", boxShadow: "0 1.6em 3.6em -1.8em rgba(0,0,0,.45)", border: "0.08em solid rgba(0,0,0,.1)" }}
    >
      {hero.bar.map((label, index) => (
        <span key={label} className="flex-1" style={{ padding: "0.5em 1.2em", borderLeft: phone || !index ? undefined : "0.08em solid rgba(0,0,0,.12)", borderTop: phone && index ? "0.08em solid rgba(0,0,0,.12)" : undefined, textAlign: "left" }}>
          <span className="block" style={{ fontSize: "0.92em", opacity: 0.75 }}>{label}</span>
          <span className="block" style={{ fontWeight: 600 }}>Choose</span>
        </span>
      ))}
      <span data-go={site.start ?? "contact"} className="inline-flex items-center justify-center" style={{ ...button, background: palette.main, color: "#ffffff" }}>
        {content.cta}
      </span>
    </div>
  ) : null;

  const header = (
    <div className="relative flex items-center justify-between" style={{ padding: phone ? "1.1em var(--side)" : "1.4em var(--side)", gap: "1.5em", borderBottom: cover ? "0.08em solid rgba(255,255,255,.25)" : `0.08em solid color-mix(in srgb, ${ink} 14%, transparent)` }}>
      <span className="min-w-0 flex-1 truncate" style={{ fontSize: "1.5em", fontWeight: elegant ? 400 : 700, letterSpacing: elegant ? "0" : "-0.02em" }}>
        {name}
      </span>
      {phone ? (
        <MenuIcon color={cover ? "#ffffff" : ink} />
      ) : (
        <span className="flex shrink-0 items-center" style={{ gap: "2em", fontWeight: 500 }}>
          <NavLinks site={site} />
          <span data-go={site.start ?? "contact"} style={{ ...(cover ? coverButton : filled), padding: "0.65em 1.3em" }}>{content.cta}</span>
        </span>
      )}
    </div>
  );

  const facts = hero.facts ? (
    <div className="grid" style={{ gridTemplateColumns: `repeat(${phone ? 2 : hero.facts.length}, minmax(0, 1fr))`, gap: phone ? "0.7em 1.2em" : "2em", padding: phone ? "1.3em var(--side)" : "1.5em var(--side)", borderBottom: `0.08em solid color-mix(in srgb, ${ink} 14%, transparent)`, fontWeight: 600, fontSize: phone ? "1em" : "1.1em" }}>
      {hero.facts.map((fact) => (
        <span key={fact} style={{ textAlign: phone ? "left" : "center" }}>{fact}</span>
      ))}
    </div>
  ) : null;

  const shade = middle
    ? "linear-gradient(rgba(0,0,0,.62), rgba(0,0,0,.48) 45%, rgba(0,0,0,.6))"
    : low
      ? "linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.08) 32%, rgba(0,0,0,.28) 52%, rgba(0,0,0,.82))"
      : "linear-gradient(rgba(0,0,0,.45), transparent 30%), linear-gradient(90deg, rgba(0,0,0,.8), rgba(0,0,0,.45) 55%, rgba(0,0,0,.12))";

  return (
    <div style={{ background: bold ? palette.dark : "#ffffff", color: ink, fontFamily: elegant ? serifFont : undefined }}>
      <div className="truncate text-center" style={{ background: bold ? palette.pop : palette.dark, color: bold ? palette.dark : "#ffffff", padding: "0.55em 1.4em", fontSize: phone ? "0.95em" : "0.92em", fontWeight: 500 }}>
        {content.band}
      </div>

      {cover ? (
        <>
          <div className="relative flex flex-col" style={{ color: "#ffffff", minHeight: phone ? "39em" : "46em", background: "#141414" }}>
            <div className="absolute inset-0">
              <HeroPicture site={site} palette={palette} phone={phone} />
            </div>
            <div className="absolute inset-0" style={{ background: phone && !middle ? "linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.15) 30%, rgba(0,0,0,.35) 50%, rgba(0,0,0,.85))" : shade }} />
            {header}
            <div className="relative flex flex-1 flex-col" style={{ justifyContent: low || (phone && !middle) ? "flex-end" : "center", padding: `${phone ? "2.4em" : "4em"} var(--side) ${bar && !phone ? "7em" : phone ? "2.4em" : "4em"}` }}>{words}</div>
          </div>
          {bar ? <div className="relative" style={{ padding: "0 var(--side)", marginTop: phone ? "-1em" : "-3em" }}>{bar}</div> : null}
        </>
      ) : card ? (
        <>
          {header}
          <div className={phone ? "" : "relative flex items-center"} style={{ minHeight: phone ? undefined : "40em" }}>
            <div className={phone ? "" : "absolute inset-0"} style={{ height: phone ? "19em" : undefined }}>
              <HeroPicture site={site} palette={palette} phone={phone} />
            </div>
            <div className="relative" style={{ background: bold ? palette.dark : "#ffffff", borderRadius: phone ? 0 : radius, padding: phone ? "1.8em var(--side)" : "3.2em", width: phone ? undefined : "35em", marginLeft: phone ? undefined : "var(--side)", boxShadow: phone ? undefined : "0 2em 4em -2em rgba(0,0,0,.4)" }}>{words}</div>
          </div>
          {bar ? <div className="relative" style={{ padding: "0 var(--side)", marginTop: phone ? "0.4em" : "-2.4em" }}>{bar}</div> : null}
        </>
      ) : app ? (
        <>
          {header}
          <div style={{ padding: `${phone ? "2.6em" : "4.6em"} var(--side) 0`, background: bold ? undefined : `linear-gradient(#ffffff, ${palette.soft})` }}>
            {words}
            <div style={{ marginTop: phone ? "2.2em" : "3.4em", paddingBottom: phone ? "2em" : "4em" }}>
              <HeroPicture site={site} palette={palette} phone={phone} />
            </div>
          </div>
        </>
      ) : (
        <>
          {header}
          <div
            className="grid"
            style={{
              gridTemplateColumns: phone ? "minmax(0,1fr)" : edge ? "minmax(0,1fr) minmax(0,1.05fr)" : "minmax(0,1fr) minmax(0,1.1fr)",
              alignItems: edge ? "stretch" : "center",
              gap: phone ? 0 : edge ? 0 : "4.5em",
              padding: phone || edge ? 0 : "3em var(--side)",
            }}
          >
            <div className="flex flex-col justify-center" style={{ order: phone ? 2 : 1, padding: phone ? "1.8em var(--side) 2.2em" : edge ? "4em 4em 4em var(--side)" : 0 }}>{words}</div>
            <div style={{ order: phone ? 1 : 2, height: phone ? "20em" : edge ? "44em" : "37em", borderRadius: phone || edge ? 0 : radius, overflow: "hidden" }}>
              <HeroPicture site={site} palette={palette} phone={phone} />
            </div>
          </div>
        </>
      )}

      {facts}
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

      <div className={site.hero.photo ? "relative overflow-hidden" : ""} style={{ borderRadius: phone ? "1.4em" : "2em", height: site.hero.photo ? (phone ? "20em" : "31em") : undefined, marginTop: phone ? "2em" : "3em", border: site.hero.photo ? "0.08em solid rgba(255,255,255,.2)" : undefined, boxShadow: `0 1em 6em -1em ${palette.main}` }}>
        <HeroPicture site={site} palette={palette} phone={phone} />
        {site.hero.photo ? (
          <div className="absolute inset-x-0 bottom-0 flex" style={{ gap: phone ? "0.5em" : "1em", padding: phone ? "3em 0.8em 0.8em" : "6em 1.4em 1.4em", background: "linear-gradient(transparent, rgba(0,0,0,.75))" }}>
            {content.services.slice(0, phone ? 2 : 3).map((service) => (
              <span key={service} className="flex-1 truncate text-center" style={{ background: "rgba(0,0,0,.5)", border: "0.08em solid rgba(255,255,255,.28)", borderRadius: "1em", padding: phone ? "0.7em 0.6em" : "0.9em 1.4em", fontWeight: 600 }}>
                {service}
              </span>
            ))}
          </div>
        ) : null}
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
  // The last photos, so the tiles do not repeat the section right below them.
  const photos = sectionPhotos(site).slice(-3);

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
        <div className={phone ? "" : "col-span-5"} style={{ ...tile, position: "relative", background: palette.main, padding: site.hero.photo ? 0 : phone ? "1.2em" : "2em 0 0 2em", height: phone && site.hero.photo ? "19em" : undefined }}>
          <div className={site.hero.photo ? "absolute inset-0" : ""}>
            {site.hero.photo ? <Photo name={site.hero.photo} /> : <AppScreen palette={palette} view="tasks" phone={phone} />}
          </div>
        </div>

        <div className={phone ? "grid grid-cols-2" : "col-span-full grid grid-cols-4"} style={{ gap: phone ? "0.7em" : "1.1em" }}>
          {content.services.map((service, index) => (
            <div key={service} className="relative flex items-end" style={{ ...tile, background: photos[index] ? "#141414" : "#ffffff", color: photos[index] ? "#ffffff" : palette.dark, minHeight: phone ? "10em" : "17em" }}>
              {photos[index] ? (
                <>
                  <div className="absolute inset-0">
                    <Photo name={photos[index]} />
                  </div>
                  <div className="absolute inset-0" style={{ background: "linear-gradient(transparent 30%, rgba(0,0,0,.78))" }} />
                </>
              ) : null}
              <span className="relative" style={{ fontSize: phone ? "1.15em" : "1.5em", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em" }}>{service}</span>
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
        <div style={{ height: site.hero.photo ? (phone ? "20em" : "34em") : undefined }}>
          <HeroPicture site={site} palette={palette} phone={phone} view="tasks" />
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
              style={{
                background: footer.background,
                color: footer.color,
                padding: theme.tiles ? (phone ? "1.8em 1.3em" : "3em") : `${phone ? "2.4em" : "3.6em"} var(--side) ${phone ? "1.6em" : "2em"}`,
                // Room for the bar at the bottom of the full-screen view.
                ...(extent === "page" ? { paddingBottom: "6.5em" } : {}),
                ...(theme.tiles ? { borderRadius: phone ? "1.5em" : "2em", marginTop: phone ? "0.7em" : "1.1em" } : {}),
              }}
            >
              <div className="grid" style={{ gap: phone ? "1.8em" : "3em", gridTemplateColumns: phone ? "minmax(0,1fr)" : "minmax(0,1.6fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr)" }}>
                <div className="min-w-0">
                  <div className="truncate" style={{ fontSize: "1.5em", fontWeight: 700, letterSpacing: "-0.02em" }}>{name}</div>
                  <div style={{ opacity: 0.8, marginTop: "0.5em", maxWidth: "24em" }}>{businessTypes[design.type].text}</div>
                </div>
                <div className="grid content-start" style={{ gap: "0.5em", fontWeight: 500 }}>
                  <NavLinks site={site} />
                </div>
                <div className="grid content-start" style={{ gap: "0.5em", opacity: 0.85 }}>
                  <span>Your phone number</span>
                  <span>Your email</span>
                  <span>{city || "Your city"}</span>
                </div>
                <div className="grid content-start" style={{ gap: "0.5em", opacity: 0.85 }}>
                  <span>Instagram</span>
                  <span>Facebook</span>
                  <span>Google Maps</span>
                </div>
              </div>
              <div className={phone ? "grid" : "flex justify-between"} style={{ gap: "0.4em 2em", marginTop: phone ? "1.8em" : "2.8em", paddingTop: "1.2em", borderTop: "0.08em solid color-mix(in srgb, currentColor 22%, transparent)", opacity: 0.8, fontSize: "0.95em" }}>
                <span className="truncate">© {name}</span>
                <span>Privacy and terms</span>
              </div>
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
