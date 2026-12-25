import { Fragment, type ReactNode } from "react"
import "@/app/globals.css"
import EarlyPress from "@/components/layout/EarlyPress"
import { rememberPress } from "@/lib/early-press"
import Navbar from "@/components/layout/Navbar"
import Zoom from "@/components/Zoom"
import Footer from "@/components/layout/Footer"
import { ThemeProvider } from "@/components/theme-provider"
import { dirOf, t, type Locale } from "@/i18n"

/** The two faces of the first screen, fetched early. The others load when a page uses them. */
const preload: Record<Locale, string[]> = {
  en: ["fustat-200-800-latin", "ibm-plex-sans-arabic-400-latin"],
  ar: ["fustat-200-800-arabic", "ibm-plex-sans-arabic-400-arabic"],
}

/**
 * What a page may load: the site's own files, and GitHub's API for the control panel (the owner's key is
 * typed there, so nothing else may be reached from here). The scripts written into the pages by Next.js need
 * 'unsafe-inline': GitHub Pages cannot send a fresh code with every answer. The apps have their own pages.
 */
const policy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "connect-src 'self' https://api.github.com",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ")

/**
 * The next page is fetched when a finger or the mouse rests on its link, before the press ends: every link here
 * loads a whole page, and on a mobile connection that was most of the wait. Only this site's own pages (12 to 30 KB
 * each): not the apps, the downloads or the panel. Browsers without this feature read past it, and Chrome leaves
 * it out when the visitor saves data.
 */
const nextPage = JSON.stringify({
  prefetch: [
    {
      where: {
        and: [
          { href_matches: "/*" },
          { not: { href_matches: ["/admin/*", "/apps/*/app/*", "/apps/*/join/*", "/*.*"] } },
          { not: { selector_matches: "[download], [target=_blank]" } },
        ],
      },
      eagerness: "moderate",
    },
  ],
})

/** The whole page frame for one language: <html>, header, main, footer. */
export default function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const d = t(locale)
  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {process.env.NODE_ENV === "production" && <meta httpEquiv="Content-Security-Policy" content={policy} />}
        <meta name="google-site-verification" content="TRmiP4XM7rQHNMBz7LJs_ZTRzVb46pLD0LJlJ-hz8QU" />
        {preload[locale].map((file) => (
          <link key={file} rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href={`/fonts/${file}.woff2`} />
        ))}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/fonts/fonts.css" />
        {/* A button pressed before the scripts have arrived: EarlyPress.tsx. */}
        <script dangerouslySetInnerHTML={{ __html: rememberPress }} />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: nextPage }} />
        {/* Paper is white: the dark theme steps aside while printing. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(c,s,d){addEventListener("beforeprint",function(){d=c.contains("dark");if(d){c.replace("dark","light");s.colorScheme="light"}});addEventListener("afterprint",function(){if(d){c.replace("light","dark");s.colorScheme="dark"}})})(document.documentElement.classList,document.documentElement.style)`,
          }}
        />
        {/* Going back in the history: the page arrives from the other side (globals.css, Motion). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `addEventListener("pagereveal",function(e){try{if(e.viewTransition&&navigation.activation.navigationType==="traverse")e.viewTransition.types.add("back")}catch(_){}})`,
          }}
        />
        <link rel="alternate" type="application/rss+xml" title="Ahmad Nayfeh - Notebook" href="/feed.xml" />
      </head>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-toast">
            {d.skip}
          </a>
          <div className="relative flex min-h-screen flex-col">
            <Navbar locale={locale} />
            <main id="main" tabIndex={-1} className="flex-1 outline-none">
              {/* The key matters: it keeps a step between <main> and the content. When the content is a moment late,
                  React reads the step above it again; if that is <main>, it looks for it in the wrong place, reports
                  error 418 and builds the whole page again. */}
              <Fragment key="content">{children}</Fragment>
            </main>
            <Footer locale={locale} />
          </div>
          <Zoom locale={locale} />
          <EarlyPress />
        </ThemeProvider>
      </body>
    </html>
  )
}
