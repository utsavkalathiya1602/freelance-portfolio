import type { CSSProperties } from "react";
import type { Palette, PreviewDesign } from "@/data/website-preview";
import type { SiteSection } from "@/data/preview-sites";

export const displayFont = "var(--font-display)";
export const serifFont = "Georgia, 'Times New Roman', serif";
export const pill: CSSProperties = { borderRadius: "99em", padding: "0.8em 1.5em", fontWeight: 700, whiteSpace: "nowrap" };

/** Colours of one section: its ground, text, cards and button. */
export type Surface = { background: string; color: string; card: string; button: CSSProperties };

export type SiteTheme = {
  radius: string;
  centered: boolean;
  /** Each section is a rounded tile (Bento). */
  tiles: boolean;
  /** Thin lines between sections (Magazine). */
  ruled: boolean;
  heading: CSSProperties;
  surface: (tone: SiteSection["tone"]) => Surface;
};

export function siteTheme(style: PreviewDesign["style"], palette: Palette): SiteTheme {
  const { main, dark, soft, pop } = palette;
  const mainButton = { background: main, color: "#ffffff" };
  const popButton = { background: pop, color: dark };
  const darkButton = { background: dark, color: "#ffffff" };
  const onDark: Surface = { background: dark, color: "#ffffff", card: "rgba(255,255,255,.1)", button: popButton };
  const onMain: Surface = { background: main, color: "#ffffff", card: "rgba(255,255,255,.15)", button: { background: "#ffffff", color: dark } };
  const onPop: Surface = { background: pop, color: dark, card: "rgba(255,255,255,.45)", button: darkButton };
  const onWhite: Surface = { background: "#ffffff", color: dark, card: soft, button: mainButton };
  const onSoft: Surface = { background: soft, color: dark, card: "#ffffff", button: mainButton };
  const heading: CSSProperties = { fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.08, fontFamily: displayFont, textWrap: "balance" };

  switch (style) {
    case "bold":
      return {
        radius: "0.5em",
        centered: false,
        tiles: false,
        ruled: false,
        heading: { ...heading, textTransform: "uppercase" },
        surface: (tone) =>
          tone === "soft"
            ? { ...onDark, background: `color-mix(in srgb, ${dark} 90%, #ffffff)` }
            : tone === "dark"
              ? onPop
              : tone === "accent"
                ? { ...onMain, button: popButton }
                : onDark,
      };
    case "elegant":
      return {
        radius: "0",
        centered: true,
        tiles: false,
        ruled: false,
        heading: { ...heading, fontFamily: serifFont, fontWeight: 400 },
        surface: (tone) => (tone === "soft" ? onSoft : tone === "dark" ? onDark : tone === "accent" ? onMain : onWhite),
      };
    case "glow": {
      const glow = (background: string): Surface => ({ background, color: "#ffffff", card: "rgba(255,255,255,.09)", button: popButton });
      return {
        radius: "1.4em",
        centered: true,
        tiles: false,
        ruled: false,
        heading,
        surface: (tone) =>
          glow(
            tone === "soft"
              ? "#111118"
              : tone === "dark"
                ? `radial-gradient(70% 90% at 15% 20%, ${main}, transparent 75%), #08080d`
                : tone === "accent"
                  ? `radial-gradient(70% 110% at 50% 100%, ${main}, transparent 78%), #08080d`
                  : "#08080d",
          ),
      };
    }
    case "bento":
      return {
        radius: "1.5em",
        centered: false,
        tiles: true,
        ruled: false,
        heading,
        surface: (tone) => (tone === "soft" ? onPop : tone === "dark" ? onDark : tone === "accent" ? onMain : onWhite),
      };
    case "magazine":
      return {
        radius: "0",
        centered: false,
        tiles: false,
        ruled: true,
        heading,
        surface: (tone) =>
          tone === "soft"
            ? { ...onWhite, button: darkButton }
            : tone === "dark"
              ? onDark
              : tone === "accent"
                ? onPop
                : { ...onSoft, button: darkButton },
      };
    default:
      return {
        radius: "1.3em",
        centered: false,
        tiles: false,
        ruled: false,
        heading,
        surface: (tone) => (tone === "soft" ? onSoft : tone === "dark" ? onDark : tone === "accent" ? onMain : onWhite),
      };
  }
}

/** Ground and drawing colours for a picture tile. Tiles change colour along a row. */
export function pictureTile(index: number, palette: Palette, card?: string): { background: string; palette: Palette } {
  // The black palette needs a grey, or its details disappear on black.
  const dark = palette.main === "#1b1b1d" ? "#5c5c64" : palette.dark;
  switch (index % 3) {
    case 1:
      return { background: palette.pop, palette: { ...palette, dark, pop: "#ffffff" } };
    case 2:
      return { background: palette.main, palette: { ...palette, dark, main: palette.pop, pop: palette.soft } };
    default:
      return { background: card ?? palette.soft, palette: { ...palette, dark } };
  }
}
