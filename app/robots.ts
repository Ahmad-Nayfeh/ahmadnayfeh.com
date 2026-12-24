export const dynamic = "force-static"
import type { MetadataRoute } from "next"
import { siteConfig } from "@/config/site"

export default function robots(): MetadataRoute.Robots {
  return {
    // The running browser apps are not for search results. Private pages say so themselves (noindex): a list here would only point at them.
    rules: { userAgent: "*", allow: "/", disallow: ["/apps/munazara/app/", "/apps/voxa/app/", "/apps/marathon/join/"] },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  }
}
