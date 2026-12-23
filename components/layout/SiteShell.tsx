import type React from "react"
import "@/app/globals.css"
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

/** The whole page frame for one language: <html>, header, main, footer. */
export default function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const d = t(locale)
  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="TRmiP4XM7rQHNMBz7LJs_ZTRzVb46pLD0LJlJ-hz8QU" />
        {preload[locale].map((file) => (
          <link key={file} rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href={`/fonts/${file}.woff2`} />
        ))}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/fonts/fonts.css" />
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
              {children}
            </main>
            <Footer locale={locale} />
          </div>
          <Zoom locale={locale} />
        </ThemeProvider>
      </body>
    </html>
  )
}
