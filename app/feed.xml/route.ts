import { getAllPosts } from "@/lib/content"
import { siteConfig } from "@/config/site"
import { localePath } from "@/i18n"

export const dynamic = "force-static"

const esc = (s: string) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`)

/** RSS feed of the notebook: every entry, in its own language. */
export async function GET() {
  const posts = await getAllPosts()
  const items = posts
    .map((p) => {
      const url = `${siteConfig.url}${localePath(p.lang, `/notebook/${p.slug}/`)}`
      return `<item><title>${esc(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.excerpt)}</description></item>`
    })
    .join("\n")
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Ahmad Nayfeh - Notebook</title>
<link>${siteConfig.url}/notebook/</link>
<atom:link href="${siteConfig.url}/feed.xml" rel="self" type="application/rss+xml"/>
<description>Technical articles and essays by Ahmad Nayfeh.</description>
${items}
</channel></rss>
`
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } })
}
