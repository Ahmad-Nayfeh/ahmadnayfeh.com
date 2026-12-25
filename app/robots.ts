export const dynamic = "force-static"
import type { MetadataRoute } from "next"
import { siteConfig } from "@/config/site"

export default function robots(): MetadataRoute.Robots {
  return {
    // Pages that are not for search results say so themselves (noindex). They must not be listed here: a robot that may
    // not open a page never reads its noindex, and the preview of a shared invitation stays empty on some services.
    // Voxa's running app has no such line yet, so it is still listed.
    rules: { userAgent: "*", allow: "/", disallow: ["/apps/voxa/app/"] },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  }
}
