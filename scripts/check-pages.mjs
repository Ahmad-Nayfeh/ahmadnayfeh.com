// Opens every page of the sitemap in a real browser, on a phone's width, in light and dark, and reports:
// accessibility faults (axe, WCAG 2.2 A and AA), sideways overflow, errors in the console, pictures that did
// not load, and links inside the site that lead nowhere.
//
//   node scripts/check-pages.mjs                          the published site (runs daily: .github/workflows/watch.yml)
//   node scripts/check-pages.mjs http://localhost:8099    a local copy: (cd out && python3 -m http.server 8099)
//
// Uses the Chrome of the machine, or the browser at $CHROME.
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { chromium } from "playwright-core"

const LIVE = "https://ahmadnayfeh.com"
const base = (process.argv[2] ?? LIVE).replace(/\/$/, "")
const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8")
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]

const map = await (await fetch(`${base}/sitemap.xml`)).text()
const pages = [...map.matchAll(/<loc>([^<]+)</g)].map((m) => new URL(m[1]).pathname).concat("/404.html", "/admin/")
if (pages.length < 20) throw new Error(`The sitemap lists only ${pages.length} pages`)

const faults = new Set()
const links = new Map()
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" })

for (const colorScheme of ["light", "dark"]) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme, reducedMotion: "reduce", bypassCSP: true })
  const page = await context.newPage()
  let at = ""
  const fault = (text) => faults.add(`${at} ${text}`)
  page.on("pageerror", (e) => fault(`script error: ${e.message}`))
  page.on("console", (m) => m.type() === "error" && fault(`console: ${m.text().slice(0, 200)}`))
  for (at of pages) {
    await page.goto(base + at, { waitUntil: "load" })
    // Pages made elsewhere (an app's own privacy page) are looked at by their apps.
    if (!(await page.locator("#main, main").count())) continue
    const seen = await page.evaluate(async () => {
      const pictures = [...document.images]
      pictures.forEach((i) => (i.loading = "eager"))
      await Promise.all(pictures.map((i) => i.decode().catch(() => {})))
      return {
        broken: pictures.filter((i) => i.src && !i.naturalWidth).map((i) => i.src),
        wide: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        links: [...document.querySelectorAll("a[href]")].map((a) => a.href.split("#")[0]).filter((h) => h.startsWith(location.origin)),
      }
    })
    seen.broken.forEach((src) => fault(`picture does not load: ${src}`))
    if (seen.wide > 0) fault(`is ${seen.wide} px wider than the screen`)
    seen.links.forEach((href) => links.has(href) || links.set(href, at))
    await page.evaluate(axe)
    const { violations } = await page.evaluate((tags) => window.axe.run(document, { runOnly: tags }), TAGS)
    for (const v of violations) fault(`${colorScheme} ${v.id}: ${v.nodes[0].target.join(" ")} (${v.nodes.length})`)
  }
  await context.close()
}
await browser.close()

for (const [href, from] of links) {
  const res = await fetch(href, { method: "HEAD" }).catch(() => null)
  if (!res?.ok) faults.add(`${from} link to ${href}: ${res?.status ?? "no answer"}`)
}

for (const f of faults) console.log(process.env.GITHUB_ACTIONS ? `::error::${f}` : f)
console.log(`${pages.length} pages, ${links.size} links, ${faults.size} faults`)
process.exit(faults.size ? 1 : 0)
