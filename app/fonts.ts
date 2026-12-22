import localFont from "next/font/local"

/**
 * The fonts are stored in app/font-files/ and served by the site itself, so a
 * build never depends on fetching them from Google Fonts. All are under the
 * SIL Open Font License (see app/font-files/README.md).
 */

/** Latin running text. */
const inter = localFont({
  src: [{ path: "./font-files/inter-100-900.woff2", weight: "100 900", style: "normal" }],
  display: "swap",
  variable: "--font-sans",
})

/** Latin display type (names, headings). */
const bricolage = localFont({
  src: [{ path: "./font-files/bricolage-600-800.woff2", weight: "600 800", style: "normal" }],
  display: "swap",
  variable: "--font-display",
})

/** Article body. */
const plexSerif = localFont({
  src: [
    { path: "./font-files/plex-serif-400.woff2", weight: "400", style: "normal" },
    { path: "./font-files/plex-serif-500.woff2", weight: "500", style: "normal" },
    { path: "./font-files/plex-serif-600.woff2", weight: "600", style: "normal" },
    { path: "./font-files/plex-serif-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./font-files/plex-serif-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./font-files/plex-serif-600-italic.woff2", weight: "600", style: "italic" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-serif",
})

/** Code. */
const plexMono = localFont({
  src: [
    { path: "./font-files/plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./font-files/plex-mono-500.woff2", weight: "500", style: "normal" },
    { path: "./font-files/plex-mono-600.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-mono",
})

/** The faces every page may use. Only Inter and Bricolage are preloaded; serif and code load when a page uses them. */
export const baseFonts = [inter, bricolage, plexSerif, plexMono].map((f) => f.variable).join(" ")
