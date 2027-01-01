import type { CSSProperties, ReactNode } from "react";
import type { Palette } from "@/data/website-preview";
import type { SiteSection } from "@/data/preview-sites";
import { Art } from "./Art";
import { pictureTile, pill, type SiteTheme, type Surface } from "./siteTheme";

type BlockProps = { palette: Palette; theme: SiteTheme; surface: Surface; phone: boolean };

const columns = (count: number): CSSProperties => ({ display: "grid", gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` });
const soft: CSSProperties = { opacity: 0.8 };
const hairline = "0.08em solid color-mix(in srgb, currentColor 22%, transparent)";

/** A flat figure used where the owner's own photo will go. */
function Person({ palette, index }: { palette: Palette; index: number }) {
  const tile = pictureTile(index, palette);
  return (
    <svg viewBox="0 0 120 120" className="block h-full w-full" aria-hidden="true" focusable="false" style={{ background: tile.background }}>
      <path d="M18 124c0-32 18-44 42-44s42 12 42 44z" fill={tile.palette.main} />
      <path d="M50 70h20v16c-4 8-16 8-20 0z" fill="#d79c75" />
      <ellipse cx="60" cy="52" rx="20" ry="24" fill="#e9b48f" />
      {index % 2 ? (
        <path d="M34 76c-14-74 66-74 52 0-8-4-8-24-14-34-8 8-20 10-30 10 0 8 0 20-8 24z" fill={tile.palette.dark} />
      ) : (
        <path d="M38 50c-4-34 48-34 44 0-4-4-6-10-8-14-8 6-18 6-28 4-4 2-6 6-8 10z" fill={tile.palette.dark} />
      )}
    </svg>
  );
}

function Tick({ palette }: { palette: Palette }) {
  return (
    <svg viewBox="0 0 20 20" className="block shrink-0" style={{ width: "1.5em", height: "1.5em" }} aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="10" fill={palette.pop} />
      <path d="M5.5 10.5l3 3 6-7" stroke={palette.dark} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionBody({ section, palette, theme, surface, phone }: BlockProps & { section: SiteSection }): ReactNode {
  const card: CSSProperties = { background: surface.card, borderRadius: theme.radius };
  const button: CSSProperties = { ...pill, borderRadius: theme.radius === "0" ? 0 : pill.borderRadius, ...surface.button };

  switch (section.kind) {
    case "cards": {
      const priceOnly = section.items.every((item) => !item.text);
      const count = phone ? (section.columns === 4 ? 2 : 1) : section.columns;
      return (
        <div style={{ ...columns(count), gap: phone ? "1.1em" : "1.6em" }}>
          {section.items.map((item, index) => {
            const tile = pictureTile(index + (index >= section.columns ? 1 : 0), palette, surface.card);
            return (
              <div key={item.title}>
                {item.art ? (
                  <div
                    style={{
                      background: tile.background,
                      borderRadius: theme.radius,
                      padding: "1.4em",
                      height: phone ? (count === 2 ? "9.5em" : "13em") : section.columns === 4 ? (priceOnly ? "15em" : "12em") : "17em",
                    }}
                  >
                    <Art name={item.art} palette={tile.palette} />
                  </div>
                ) : null}
                <div className={priceOnly && !phone ? "flex items-baseline justify-between" : ""} style={{ marginTop: "0.9em", gap: "1em" }}>
                  <div style={{ ...theme.heading, fontSize: phone ? "1.15em" : "1.3em", letterSpacing: "-0.02em" }}>{item.title}</div>
                  {item.text ? <div style={{ ...soft, marginTop: "0.3em" }}>{item.text}</div> : null}
                  {item.meta ? <div style={{ fontWeight: 700, marginTop: priceOnly ? 0 : "0.4em" }}>{item.meta}</div> : null}
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    case "menu":
      return (
        <div style={{ ...columns(phone ? 1 : section.groups.length), gap: phone ? "1em" : "1.6em" }}>
          {section.groups.map((group) => (
            <div key={group.title} style={{ ...card, padding: phone ? "1.4em" : "1.9em" }}>
              <div style={{ ...theme.heading, fontSize: "1.6em", marginBottom: "0.6em" }}>{group.title}</div>
              {group.items.map(([name, price]) => (
                <div key={name} className="flex items-baseline" style={{ gap: "0.6em", padding: "0.45em 0" }}>
                  <span style={{ fontWeight: 600 }}>{name}</span>
                  <span className="flex-1" style={{ borderBottom: "0.12em dotted color-mix(in srgb, currentColor 40%, transparent)" }} />
                  <span style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{price}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      );

    case "table":
      return (
        <div className="overflow-hidden" style={card}>
          {[section.head, ...section.rows].map((row, index) => (
            <div
              key={row.join()}
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))`,
                gap: "1em",
                padding: phone ? "0.9em 1em" : "1.1em 1.8em",
                borderTop: index > 1 ? hairline : undefined,
                ...(index === 0 ? { ...surface.button, fontWeight: 700 } : {}),
              }}
            >
              {row.map((cell, cellIndex) => (
                <span key={cellIndex} style={{ fontWeight: index === 0 || cellIndex === 0 ? 700 : 400 }}>
                  {cell}
                </span>
              ))}
            </div>
          ))}
        </div>
      );

    case "plans": {
      // One size for the whole row, so the cards line up.
      const longPrice = section.items.some((plan) => plan.price.length > 9);
      return (
        <div style={{ ...columns(phone ? 1 : 3), gap: phone ? "1em" : "1.5em", alignItems: "center" }}>
          {section.items.map((plan) => {
            const best = plan.best ? { background: palette.main, color: "#ffffff" } : {};
            return (
              <div key={plan.title} style={{ ...card, ...best, padding: phone ? "1.6em" : plan.best ? "2.8em 2em" : "2em", textAlign: "left" }}>
                <div style={{ fontWeight: 700 }}>{plan.title}</div>
                <div style={{ ...theme.heading, fontSize: longPrice ? "1.8em" : "2.7em", marginTop: "0.2em" }}>{plan.price}</div>
                <div className="grid" style={{ gap: "0.7em", marginTop: "1.3em" }}>
                  {plan.points.map((point) => (
                    <span key={point} className="flex items-center" style={{ gap: "0.7em" }}>
                      <Tick palette={palette} />
                      {point}
                    </span>
                  ))}
                </div>
                <div className="text-center" data-go="contact" style={{ ...button, ...(plan.best ? { background: "#ffffff", color: palette.dark } : {}), marginTop: "1.6em" }}>
                  Choose
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    case "people":
      return (
        <div style={{ ...columns(3), gap: phone ? "0.8em" : "1.8em" }}>
          {section.items.map((item, index) => (
            <div key={index} className="text-center">
              <div className="mx-auto overflow-hidden" style={{ width: phone ? "6em" : "13em", height: phone ? "6em" : "13em", borderRadius: theme.radius === "0" ? 0 : "50%" }}>
                <Person palette={palette} index={index} />
              </div>
              <div style={{ fontWeight: 700, fontSize: phone ? "0.95em" : "1.25em", marginTop: "0.8em", lineHeight: 1.2 }}>{item.title}</div>
              <div style={{ ...soft, fontSize: phone ? "0.9em" : "1em" }}>{item.text}</div>
            </div>
          ))}
        </div>
      );

    case "steps":
      return (
        <div style={{ ...columns(phone ? 1 : section.items.length), gap: phone ? "1.2em" : "2em", textAlign: "left" }}>
          {section.items.map((item, index) => (
            <div key={item.title} className={phone ? "flex" : ""} style={{ gap: "1em", borderTop: phone ? undefined : hairline, paddingTop: phone ? 0 : "1.5em" }}>
              <span
                className="inline-flex shrink-0 items-center justify-center"
                style={{ ...surface.button, width: "2.6em", height: "2.6em", borderRadius: theme.radius === "0" ? 0 : "50%", fontWeight: 800 }}
              >
                {index + 1}
              </span>
              <div style={{ marginTop: phone ? 0 : "1em" }}>
                <div style={{ ...theme.heading, fontSize: "1.4em", letterSpacing: "-0.02em" }}>{item.title}</div>
                <div style={{ ...soft, marginTop: "0.3em" }}>{item.text}</div>
              </div>
            </div>
          ))}
        </div>
      );

    case "mosaic":
      return (
        <div style={{ ...columns(phone ? 2 : 4), gap: phone ? "0.7em" : "1em", gridAutoRows: phone ? "10em" : "15em" }}>
          {section.items.map((item, index) => {
            const tile = pictureTile(index === 0 ? 2 : index, palette, surface.card);
            return (
              <div
                key={item.title}
                className="relative overflow-hidden"
                style={{
                  background: tile.background,
                  borderRadius: theme.radius,
                  padding: index === 0 ? "2em 2em 3.4em" : "1.2em 1.2em 2.8em",
                  gridColumn: index === 0 ? "span 2" : undefined,
                  gridRow: index === 0 && !phone ? "span 2" : undefined,
                }}
              >
                <Art name={item.art} palette={tile.palette} />
                <span
                  className="absolute truncate"
                  style={{ left: "0.8em", bottom: "0.8em", maxWidth: "calc(100% - 1.6em)", background: "#ffffff", color: palette.dark, borderRadius: theme.radius === "0" ? 0 : "99em", padding: "0.25em 0.9em", fontWeight: 700, fontSize: "0.92em" }}
                >
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      );

    case "split":
      return (
        <div className="grid" style={{ gap: "1em", textAlign: "left" }}>
          {section.points.map((point) => (
            <div key={point} className="flex items-center" style={{ gap: "0.9em", fontSize: "1.15em", fontWeight: 600 }}>
              <Tick palette={palette} />
              {point}
            </div>
          ))}
        </div>
      );

    case "perks":
      return (
        <div style={{ ...columns(phone ? 2 : section.items.length), gap: phone ? "0.8em" : "1.3em" }}>
          {section.items.map((item) => (
            <div key={item.title} style={{ ...card, padding: phone ? "1.1em" : "1.6em", textAlign: "left" }}>
              <Tick palette={palette} />
              <div style={{ fontWeight: 700, fontSize: "1.15em", marginTop: "0.8em", lineHeight: 1.25 }}>{item.title}</div>
              <div style={{ ...soft, marginTop: "0.2em" }}>{item.text}</div>
            </div>
          ))}
        </div>
      );

    case "faq":
      return (
        <div style={{ maxWidth: phone ? undefined : "52em", marginInline: theme.centered ? "auto" : undefined, textAlign: "left" }}>
          {section.items.map((item) => (
            <div key={item.title} style={{ borderTop: hairline, padding: "1.2em 0" }}>
              <div style={{ fontWeight: 700, fontSize: "1.25em" }}>{item.title}</div>
              <div style={{ ...soft, marginTop: "0.3em" }}>{item.text}</div>
            </div>
          ))}
        </div>
      );

    case "quote":
      return (
        <div style={{ ...columns(phone ? 1 : 3), gap: phone ? "0.9em" : "1.4em", textAlign: "left" }}>
          {["Your first customer review goes here.", "Add a short review in the customer's own words.", "Show the name only if they agree."].map((text, index) => (
            <div key={text} style={{ ...card, padding: "1.7em" }}>
              <div style={{ fontSize: "1.3em", lineHeight: 1.4, fontFamily: theme.heading.fontFamily }}>“{text}”</div>
              <div className="flex items-center" style={{ gap: "0.8em", marginTop: "1.3em" }}>
                <span className="overflow-hidden" style={{ width: "2.8em", height: "2.8em", borderRadius: "50%" }}>
                  <Person palette={palette} index={index} />
                </span>
                <span style={{ fontWeight: 700 }}>Customer name</span>
              </div>
            </div>
          ))}
        </div>
      );

    case "contact":
      return (
        <div style={{ display: "grid", gridTemplateColumns: phone ? "minmax(0,1fr)" : "minmax(0,1fr) minmax(0,1.25fr)", gap: phone ? "1.8em" : "4em", textAlign: "left" }}>
          <div className="grid content-start" style={{ gap: "1.2em" }}>
            {section.info.map((item) => (
              <div key={item.title} style={{ borderTop: hairline, paddingTop: "1em" }}>
                <div style={{ ...soft, fontWeight: 600 }}>{item.title}</div>
                <div style={{ fontWeight: 700, fontSize: "1.25em", lineHeight: 1.35 }}>{item.text}</div>
              </div>
            ))}
          </div>
          <div style={{ background: "#ffffff", color: palette.dark, borderRadius: theme.radius, padding: phone ? "1.3em" : "2em", boxShadow: "0 1.2em 3em -1.6em rgba(0,0,0,.35)" }}>
            <div style={{ ...columns(phone ? 1 : 2), gap: "1em" }}>
              {section.fields.map((field) => (
                <div key={field} style={{ border: `0.08em solid ${palette.dark}44`, borderRadius: theme.radius === "0" ? 0 : "0.7em", padding: "0.8em 1em" }}>
                  <span style={{ opacity: 0.75 }}>{field}</span>
                </div>
              ))}
            </div>
            <div className="text-center" style={{ ...pill, borderRadius: theme.radius === "0" ? 0 : pill.borderRadius, background: palette.main, color: "#ffffff", marginTop: "1.1em", padding: "1em 1.5em" }}>
              {section.button}
            </div>
          </div>
        </div>
      );
  }
}

/** The business's own sections, drawn under the first screen. */
export function SiteSections({ sections, palette, theme, phone }: { sections: SiteSection[]; palette: Palette; theme: SiteTheme; phone: boolean }) {
  return sections.map((section) => {
    const surface = theme.surface(section.tone);
    const withArt = section.kind === "split";
    const centered = theme.centered && !withArt && section.kind !== "contact";
    const tile = withArt ? pictureTile(!section.tone || section.tone === "page" ? 0 : section.tone === "dark" || (section.tone === "soft" && theme.tiles) ? 2 : 1, palette, surface.card) : null;
    const body = <SectionBody section={section} palette={palette} theme={theme} surface={surface} phone={phone} />;
    const head = (
      <div style={{ marginBottom: phone ? "1.5em" : withArt ? "1.8em" : "2.4em", textAlign: centered ? "center" : "left" }}>
        <div style={{ ...theme.heading, fontSize: phone ? "2em" : theme.ruled ? "3.8em" : "3em" }}>{section.title}</div>
        {section.text ? (
          <div style={{ ...soft, fontSize: phone ? "1.05em" : "1.2em", marginTop: "0.7em", maxWidth: "36em", marginInline: centered ? "auto" : undefined }}>{section.text}</div>
        ) : null}
      </div>
    );

    return (
      <div
        key={section.id}
        data-section={section.id}
        style={{
          background: surface.background,
          color: surface.color,
          padding: theme.tiles ? (phone ? "1.8em 1.3em" : "3.4em 3em") : `${phone ? "2.8em" : "5em"} var(--side)`,
          ...(theme.tiles ? { borderRadius: phone ? "1.5em" : "2em", marginTop: phone ? "0.7em" : "1.1em" } : {}),
          ...(theme.ruled ? { borderTop: `0.1em solid ${palette.dark}` } : {}),
        }}
      >
        {withArt && tile && section.kind === "split" ? (
          <div style={{ display: "grid", gridTemplateColumns: phone ? "minmax(0,1fr)" : "minmax(0,1fr) minmax(0,1fr)", gap: phone ? "1.6em" : "5em", alignItems: "center" }}>
            <div style={{ order: phone || section.flip ? 2 : 1 }}>
              {head}
              {body}
            </div>
            <div style={{ order: phone || section.flip ? 1 : 2, background: tile.background, borderRadius: theme.radius, padding: "2em", height: phone ? "16em" : "27em" }}>
              <Art name={section.art} palette={tile.palette} />
            </div>
          </div>
        ) : (
          <>
            {head}
            {body}
          </>
        )}
      </div>
    );
  });
}
