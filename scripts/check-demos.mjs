// Uses each experiment of the project pages the way a visitor does, in both languages, and compares its answer
// with a number the project itself gives. A page can look whole while its experiment is dead.
//
//   node scripts/check-demos.mjs [http://localhost:8099]    (daily on the published site: .github/workflows/watch.yml)
import { readFileSync } from "node:fs"
import { chromium } from "playwright-core"

const base = (process.argv[2] ?? "https://ahmadnayfeh.com").replace(/\/$/, "")
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" })
const numbers = (text) => [...text.replace(/,/g, "").matchAll(/\d+(\.\d+)?/g)].map((m) => Number(m[0]))

/** The state is asked for again until it is right: slow machines and the published site take their time. */
async function until(what, ask) {
  let last
  for (let i = 0; i < 40; i++) {
    last = await ask()
    if (last === true) return
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error(`${what}, the page says: ${last}`)
}

const demos = {
  async "ai-bearing-diagnosis"({ choices, says }) {
    for (let i = 0; i < 4; i++) {
      await choices.nth(i).click()
      const name = await choices.nth(i).innerText()
      await until(`the network names "${name}"`, async () => {
        const text = await says()
        return text.startsWith(`${name}:`) || text
      })
    }
  },
  async "digital-image-processing-lib"({ choices, says }) {
    await choices.nth(3).click()
    await until("the median filter helps against salt and pepper", async () => {
      const text = await says()
      const [before, after] = numbers(text)
      return (before > 5 && after > before + 5) || text
    })
  },
  async "wind-power-forecasting"({ part, sliders }) {
    const misses = () => part.locator("dl").innerText()
    await until("one hour ahead 368, 375 and 1,385 kW", async () => {
      const text = await misses()
      return numbers(text).join() === "368,375,1385" || text
    })
    await sliders.nth(1).fill("23")
    await until("24 hours ahead 1,665 kW", async () => {
      const text = await misses()
      return numbers(text)[0] === 1665 || text
    })
  },
  async "frequency-decomposition-explorer"({ choices, says }) {
    await choices.nth(1).click()
    await until("a small part of the waves holds most of the contrast", async () => {
      const text = await says()
      const [share, energy] = numbers(text)
      return (share < 2 && energy > 40 && energy < 100) || text
    })
  },
}

// A new experiment without a step here is a fault.
const listed = [...readFileSync(new URL("../lib/demos.ts", import.meta.url), "utf8").match(/demoSlugs = \[([^\]]+)/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1])
const faults = listed.filter((slug) => !demos[slug]).map((slug) => `${slug}: no step in scripts/check-demos.mjs`)

for (const [slug, use] of Object.entries(demos)) {
  for (const locale of ["", "/ar"]) {
    const at = `${locale}/projects/${slug}/`
    const once = async () => {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
      const errors = []
      page.on("pageerror", (e) => errors.push(e.message))
      try {
        await page.goto(base + at, { waitUntil: "load" })
        const part = page.locator("#try")
        await use({ part, choices: part.locator("button.chip-filter"), sliders: part.locator("input[type=range]"), says: () => part.locator("p[aria-live]").innerText() })
        // A drawing that stayed empty is one colour.
        const empty = await part.locator("canvas").evaluateAll((all) => all.filter((c) => new Set(c.getContext("2d").getImageData(0, 0, c.width, c.height).data.filter((_, i) => i % 4 === 0)).size < 2).length)
        if (empty) throw new Error(`${empty} empty drawings`)
        if (errors.length) throw new Error(errors[0])
        return null
      } catch (e) {
        return e.message.split("\n")[0]
      } finally {
        await page.close()
      }
    }
    // The server sometimes drops a file: a fault counts when a second try finds one too.
    if (await once()) {
      const fault = await once()
      if (fault) faults.push(`${at} ${fault}`)
    }
  }
}
await browser.close()
for (const f of faults) console.log(process.env.GITHUB_ACTIONS ? `::error::${f}` : f)
console.log(`${Object.keys(demos).length} experiments in 2 languages, ${faults.length} faults`)
process.exit(faults.length ? 1 : 0)
