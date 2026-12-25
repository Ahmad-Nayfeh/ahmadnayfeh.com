// Opens every page of the sitemap in a real browser, on a phone's width, in light and dark, and reports:
// accessibility faults (axe, WCAG 2.2 A and AA), sideways overflow, errors in the console, pictures that did
// not load, links inside the site that lead nowhere, and layout() below: rules of the design system seen on the page.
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

/** Runs in the page. L-29: buttons keep 8 px between them. R-13: every line starts at the page's start edge. F-16: no native list. */
function layout() {
  const out = []
  const name = (e) => `${e.tagName.toLowerCase()} "${(e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 30)}"`
  const seen = (e) => e.offsetWidth > 1 && e.offsetHeight > 1 && getComputedStyle(e).visibility !== "hidden" && !e.closest(".sr-only, dialog:not([open])")
  const buttons = [...document.querySelectorAll(".btn, .chip")].filter(seen).map((e) => ({ e, r: e.getBoundingClientRect() }))
  buttons.forEach((a, i) => {
    for (const b of buttons.slice(i + 1)) {
      if (a.e.contains(b.e) || b.e.contains(a.e)) continue
      const x = Math.max(a.r.left, b.r.left) - Math.min(a.r.right, b.r.right)
      const y = Math.max(a.r.top, b.r.top) - Math.min(a.r.bottom, b.r.bottom)
      if (Math.max(x, y) < 7.5) out.push(`less than 8 px between ${name(a.e)} and ${name(b.e)}`)
    }
  })
  const page = document.documentElement.dir === "rtl" ? "right" : "left"
  for (const e of document.querySelectorAll("main .card *, footer *")) {
    const s = getComputedStyle(e)
    if (!seen(e) || s.display.startsWith("inline") || e.closest(".btn, .chip, .w-fit, svg")) continue
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue
    const edge = s.textAlign === "start" ? (s.direction === "rtl" ? "right" : "left") : s.textAlign
    if (["left", "right"].includes(edge) && edge !== page) out.push(`starts at the wrong edge: ${name(e)}`)
  }
  // A picture named after its file says nothing to a screen reader.
  for (const i of document.querySelectorAll("main img[alt]")) if (/^\w+_\w+$|^\w*\d$/.test(i.alt)) out.push(`picture without a real description: "${i.alt}"`)
  out.push(...outside())
  if (document.querySelector("select")) out.push("has a native list (select)")
  return out
}

/**
 * What is partly off the screen. The page clips its sides, so its own width says nothing. Whatever lies in
 * something that scrolls sideways or is cut on purpose is left out.
 */
function outside() {
  const wide = document.documentElement.clientWidth
  const out = []
  for (const e of document.querySelectorAll("a, button, input, h1, h2, h3, p, li, img, video, .card")) {
    const r = e.getBoundingClientRect()
    if (r.width <= 1 || (r.left >= -1 && r.right <= wide + 1) || e.closest(".katex, .sr-only, [aria-hidden=true], dialog:not([open])")) continue
    let box = e.parentElement
    while (box && box !== document.body && getComputedStyle(box).overflowX === "visible") box = box.parentElement
    if (box && box !== document.body) continue
    out.push(`off the screen: ${e.tagName.toLowerCase()} "${(e.textContent || e.alt || "").trim().slice(0, 30)}"`)
  }
  return out
}

for (const colorScheme of ["light", "dark"]) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme, reducedMotion: "reduce", bypassCSP: true })
  const page = await context.newPage()
  let at = ""
  let found = new Set()
  const fault = (text) => found.add(`${at} ${text}`)
  page.on("pageerror", (e) => fault(`script error: ${e.message}`))
  page.on("console", (m) => m.type() === "error" && fault(`console: ${m.text().slice(0, 200)}`))
  const look = async () => {
    found = new Set()
    await page.goto(base + at, { waitUntil: "load" })
    // Pages made elsewhere (an app's own privacy page) are looked at by their apps.
    if (!(await page.locator("#main, main").count())) return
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
    // The admin page is Arabic inside the English frame of the site.
    for (const f of await page.evaluate(`(() => { ${outside}; return (${layout})() })()`)) if (at !== "/admin/" || !f.startsWith("starts")) fault(f)
    // The same on a small phone with larger text.
    await page.setViewportSize({ width: 360, height: 800 })
    await page.evaluate(() => (document.documentElement.style.fontSize = "130%"))
    for (const f of await page.evaluate(outside)) fault(`360 wide, text 130%: ${f}`)
    await page.evaluate(() => (document.documentElement.style.fontSize = ""))
    await page.setViewportSize({ width: 390, height: 844 })
    seen.links.forEach((href) => links.has(href) || links.set(href, at))
    await page.evaluate(axe)
    const { violations } = await page.evaluate((tags) => window.axe.run(document, { runOnly: tags }), TAGS)
    for (const v of violations) fault(`${colorScheme} ${v.id}: ${v.nodes[0].target.join(" ")} (${v.nodes.length})`)
  }
  for (at of pages) {
    await look()
    // The server sometimes drops one file. A fault counts when a second look finds it too.
    if (found.size) {
      const first = found
      await page.waitForTimeout(3000)
      await look()
      found.forEach((f) => first.has(f) && faults.add(f))
    }
  }
  await context.close()
}

// A script the server does not have yet must not leave the buttons dead (scripts/retry-files.mjs).
{
  const page = await browser.newPage()
  let missing
  await page.route(/\/_next\/static\/chunks\/app\/.*\/layout-/, (route) => {
    missing ??= route.request().url()
    return route.request().url() === missing ? route.fulfill({ status: 404, body: "" }) : route.continue()
  })
  await page.goto(`${base}/`)
  const alive = () => Object.keys(document.querySelector("header button") ?? {}).some((k) => k.startsWith("__reactProps"))
  await page.waitForFunction(alive, null, { timeout: 20000 }).catch(() => faults.add("/ stays dead when one script is missing at first"))
  if (!missing) faults.add("/ the script for the test of a missing file was not found")
}
await browser.close()

for (const [href, from] of links) {
  const ask = () => fetch(href, { method: "HEAD" }).catch(() => null)
  let res = await ask()
  if (!res?.ok) res = await ask()
  if (!res?.ok) faults.add(`${from} link to ${href}: ${res?.status ?? "no answer"}`)
}

for (const f of faults) console.log(process.env.GITHUB_ACTIONS ? `::error::${f}` : f)
console.log(`${pages.length} pages, ${links.size} links, ${faults.size} faults`)
process.exit(faults.size ? 1 : 0)
