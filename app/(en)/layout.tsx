import type React from "react"
import type { Metadata, Viewport } from "next"
import SiteShell from "@/components/layout/SiteShell"
import { dark, light } from "@/app/ds/tokens"
import { siteConfig } from "@/config/site"
import { ownerName } from "@/i18n"

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: ownerName.en, template: `%s | ${ownerName.en}` },
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
}

/** The browser bar on phones takes the colour of the page. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: light.bgCanvas },
    { media: "(prefers-color-scheme: dark)", color: dark.bgCanvas },
  ],
}

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell locale="en">
      {children}
    </SiteShell>
  )
}
