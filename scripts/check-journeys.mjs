// Walks the main tasks of docs/JOURNEYS.md as a visitor on a phone does: by pressing what is on the page.
// check-pages.mjs looks at every page but presses nothing, so a dead menu or an empty search would pass there.
//
//   node scripts/check-journeys.mjs [http://localhost:8099]    (daily on the published site: .github/workflows/watch.yml)
import { chromium } from "playwright-core"

const base = (process.argv[2] ?? "https://ahmadnayfeh.com").replace(/\/$/, "")
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" })

const at = (page, path) => page.waitForURL((url) => url.pathname === path)
const menu = async (page) => {
  await page.locator('button[aria-controls="mobile-nav"]').click()
  return page.locator("#mobile-nav")
}
const must = (ok, what) => {
  if (!ok) throw new Error(what)
}

const journeys = {
  async "1: the same page in the other language"(page) {
    await page.goto(`${base}/apps/reel/`)
    await page.locator('header a[lang="ar"]').first().click()
    await at(page, "/ar/apps/reel/")
    must((await page.locator("html").getAttribute("dir")) === "rtl", "the Arabic page is not right to left")
    await page.locator('header a[lang="en"]').first().click()
    await at(page, "/apps/reel/")
  },
  async "2: from the home page to an app's download"(page) {
    await page.goto(`${base}/ar/`)
    await (await menu(page)).locator('a[href="/ar/apps/"]').click()
    await at(page, "/ar/apps/")
    await page.locator('main a[href="/ar/apps/reel/"]').first().click()
    await at(page, "/ar/apps/reel/")
    const file = await page.locator('main a[href$=".apk"]:visible').first().getAttribute("href")
    const answer = await page.request.head(new URL(file, base).href)
    must(answer.ok(), `${file} answers ${answer.status()}`)
  },
  async "3 and 4: the CV and the mail address from the menu"(page) {
    await page.goto(`${base}/ar/notebook/`)
    const open = await menu(page)
    must(await open.locator('a[href^="mailto:"]').isVisible(), "no mail address in the menu")
    const cv = await open.locator('a[href$=".pdf"]').getAttribute("href")
    const answer = await page.request.head(new URL(cv, base).href)
    must(answer.ok(), `${cv} answers ${answer.status()}`)
  },
  async "6: the search finds an app by what it does"(page) {
    await page.goto(`${base}/ar/`)
    await page.locator('header button[aria-label="البحث في الموقع"]:visible').first().click()
    await page.locator("dialog[open] input[type=search]").fill("تفريغ الصوت")
    await page.locator('dialog[open] a[href="/ar/apps/voxa/"]').first().click()
    await at(page, "/ar/apps/voxa/")
  },
  async "the chosen look stays on the next page"(page) {
    await page.goto(`${base}/`)
    for (const look of ["dark", "light", "dark"]) {
      await page.locator(`footer label:has(input[value="${look}"])`).click()
      await page.waitForFunction((l) => document.documentElement.classList.contains(l), look)
    }
    await page.goto(`${base}/ar/apps/`)
    must(await page.evaluate(() => document.documentElement.classList.contains("dark")), "the look was forgotten")
  },
  async "a button pressed before the scripts have arrived still works"(page) {
    await page.route("**/_next/static/chunks/**", async (route) => {
      await new Promise((done) => setTimeout(done, 1500))
      await route.continue().catch(() => {})
    })
    await page.goto(`${base}/ar/`, { waitUntil: "commit" })
    await page.locator('header button[aria-label="البحث في الموقع"]:visible').first().click()
    await page.waitForSelector("dialog[open] input[type=search]")
  },
}

const faults = []
for (const [name, walk] of Object.entries(journeys)) {
  const once = async () => {
    const page = await browser.newPage({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, colorScheme: "light" })
    page.setDefaultTimeout(15000)
    const errors = []
    page.on("pageerror", (e) => errors.push(e.message))
    try {
      await walk(page)
      return errors[0] ?? null
    } catch (e) {
      return e.message.split("\n")[0]
    } finally {
      await page.close()
    }
  }
  // The server sometimes drops a file: a fault counts when a second try finds one too.
  const fault = (await once()) && (await once())
  if (fault) faults.push(`${name}: ${fault}`)
}
await browser.close()
for (const f of faults) console.log(process.env.GITHUB_ACTIONS ? `::error::${f}` : f)
console.log(`${Object.keys(journeys).length} journeys, ${faults.length} faults`)
process.exit(faults.length ? 1 : 0)
