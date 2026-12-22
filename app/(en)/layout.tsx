import type React from "react"
import type { Metadata, Viewport } from "next"
import SiteShell from "@/components/layout/SiteShell"
import { baseFonts } from "@/app/fonts"
import { arabicFonts } from "@/app/fonts-en"
import { siteConfig } from "@/config/site"
import { ownerName } from "@/i18n"

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: ownerName.en, template: `%s | ${ownerName.en}` },
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
}

/** The browser bar on phones takes the colour of the block that opens every page. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1B3BDB" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1230" },
  ],
}

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell locale="en" fonts={`${baseFonts} ${arabicFonts}`}>
      {children}
    </SiteShell>
  )
}
