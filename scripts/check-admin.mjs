// Walks the owner's panel (/admin/) in a real browser against a stand-in for GitHub: who is let in, what
// each screen writes, undo, delete, a clash with another device, accessibility and overflow.
// Nothing reaches GitHub, and no real key is ever used here.
//
//   node scripts/check-admin.mjs                          the published page (runs daily: .github/workflows/watch.yml)
//   node scripts/check-admin.mjs http://localhost:8099    a local copy: (cd out && python3 -m http.server 8099)
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { chromium } from "playwright-core"

const base = (process.argv[2] ?? "https://ahmadnayfeh.com").replace(/\/$/, "")
const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8")
const SETTINGS = "content/site-settings.json"
const WRITER = "writer-key"
const READER = "reader-key"
const REMOVED = "removed-key"

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" })
const post = (title, kind = "essay") => `---\ntitle: "${title}"\ndate: "2026-01-02"\nkind: "${kind}"\nlang: "ar"\n---\n\nنص.\n`

async function open({ width = 390, colorScheme = "light", oldKey } = {}) {
  const files = new Map([
    [SETTINGS, JSON.stringify({ hidden: { apps: [], projects: [], posts: [], sections: [] }, home: { apps: ["voxa", "khatwa", "shasha"], projects: 3, posts: 3 } })],
    ["content/blog/one.mdx", post("نص أول")],
    ["content/blog/two.mdx", post("نص ثانٍ", "article")],
  ])
  const writes = []
  const errors = []
  const state = { clash: 0, lose: 0, fail: 0 }
  const context = await browser.newContext({ viewport: { width, height: 820 }, colorScheme, reducedMotion: "reduce", bypassCSP: true })
  const page = await context.newPage()
  page.on("pageerror", (e) => errors.push(e.message))
  await context.route("https://api.github.com/**", async (route) => {
    const request = route.request()
    const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*" }
    const answer = (status, body = {}) => route.fulfill({ status, headers: cors, contentType: "application/json", body: JSON.stringify(body) })
    if (request.method() === "OPTIONS") return answer(200)
    const path = new URL(request.url()).pathname.replace(/^\/repos\/[^/]+\/[^/]+/, "")
    const key = (await request.allHeaders()).authorization?.replace("Bearer ", "")
    if (path.startsWith("/actions")) {
      if (key) errors.push("the key was sent where it is not needed")
      return answer(200, { workflow_runs: [{ status: "completed", conclusion: "success", updated_at: "2026-01-02T03:04:05Z", html_url: "https://github.com/" }] })
    }
    if (key !== WRITER && key !== READER) return answer(401)
    if (path === "") return answer(200, { permissions: { push: key === WRITER } })
    const file = decodeURIComponent(path.replace("/contents/", ""))
    if (request.method() === "GET") {
      if (file === "content/blog") return answer(200, [...files.keys()].filter((f) => f.startsWith("content/blog/")).map((f) => ({ type: "file", name: f.slice(13), path: f, sha: "1" })))
      return files.has(file) ? answer(200, { encoding: "base64", content: Buffer.from(files.get(file)).toString("base64"), sha: "1" }) : answer(404)
    }
    if (state.clash-- > 0) return answer(409)
    if (state.fail) return state.fail === 502 ? route.fulfill({ status: 502, headers: cors, body: "" }) : answer(state.fail)
    // As GitHub does: a file that is there cannot be created again, one that is gone cannot be deleted.
    if (request.method() === "PUT" && files.has(file) && !request.postDataJSON().sha) return answer(422)
    if (request.method() === "DELETE" && !files.has(file)) return answer(404)
    writes.push(`${request.method()} ${file}`)
    if (request.method() === "DELETE") files.delete(file)
    else files.set(file, Buffer.from(request.postDataJSON().content, "base64").toString())
    return state.lose-- > 0 ? route.abort() : answer(200, { content: { sha: "2" } })
  })
  if (oldKey) {
    // As an older version of the page left it: put there once, before the visit.
    await page.goto(`${base}/404.html`)
    await page.evaluate((k) => localStorage.setItem("write.key", k), oldKey)
  }
  await page.goto(`${base}/admin/`)
  return {
    page, writes, errors, state, files,
    settings: () => JSON.parse(files.get(SETTINGS)),
    go: async (hash) => { await page.evaluate((h) => (location.hash = h), hash); await page.waitForTimeout(250) },
    write: async (hash) => { await page.evaluate((h) => (location.hash = h), hash); await page.waitForSelector("#admin-title") },
    enter: async (key) => { await page.fill("#admin-key", key); await page.keyboard.press("Enter") },
  }
}
const step = (text) => console.log(`ok  ${text}`)

{
  const v = await open()
  for (const key of ["no-such-key", READER, REMOVED]) {
    await v.enter(key)
    await v.page.waitForSelector("main form [role=alert]")
    assert.equal(await v.page.locator("#needs").count(), 0)
    await v.page.reload()
  }
  assert.deepEqual(v.writes, [])
  step("a wrong key, a key that may only read and a key that was removed are all refused")
  assert.deepEqual(v.errors, [])
}
{
  const context = await browser.newContext()
  const page = await context.newPage()
  await page.route("**/_next/static/chunks/**", async (route) => {
    await new Promise((done) => setTimeout(done, 700))
    await route.continue()
  })
  await page.goto(`${base}/admin/`, { waitUntil: "commit" })
  await page.fill("#admin-key", "typed-early")
  await page.waitForSelector("main form button[type=submit]:enabled", { timeout: 15000 })
  assert.equal(await page.inputValue("#admin-key"), "typed-early")
  await context.close()
  step("a key filled in before the scripts arrive still opens the button")
}
{
  const v = await open({ oldKey: WRITER })
  assert.equal(await v.page.inputValue("#admin-key"), WRITER)
  await v.page.click("main button[type=submit]")
  await v.page.waitForSelector("#needs")
  const kept = await v.page.evaluate(() => JSON.stringify(localStorage) + JSON.stringify(sessionStorage) + document.cookie)
  assert.ok(!kept.includes(WRITER))
  step("a key kept by an older version opens the panel once and is then gone from the browser")

  await v.go("#content/apps")
  await v.page.click('[data-slug="reel"]')
  await v.page.click('[data-slug="voxa"]')
  await v.page.click("#admin-status button")
  await v.page.waitForTimeout(3200)
  assert.deepEqual(v.writes, [`PUT ${SETTINGS}`])
  assert.deepEqual(v.settings().hidden.apps, ["reel"])
  step("two switches and an undo are one save")

  v.state.clash = 1
  await v.page.click('[data-slug="reel"]')
  await v.page.waitForTimeout(3200)
  assert.deepEqual(v.settings().hidden.apps, [])
  v.state.clash = 9
  await v.page.click('[data-slug="reel"]')
  await v.page.waitForSelector('#admin-status[data-tone="error"]')
  assert.ok(await v.page.isChecked('[data-slug="reel"]'))
  v.state.clash = 0
  step("a clash is tried again, and a save that fails is said and shown as it is")

  await v.go("#content/front")
  await v.page.locator('[data-testid="home-apps"] [data-slug="khatwa"] button').first().click()
  await v.page.waitForTimeout(3200)
  assert.deepEqual(v.settings().home.apps, ["khatwa", "voxa", "shasha"])
  step("the order of the front page is saved")

  await v.go("#content/notebook")
  const first = v.page.locator('[data-testid="post-list"] [data-file="one.mdx"] button')
  await first.last().click()
  await v.page.keyboard.press("Escape")
  assert.ok(v.files.has("content/blog/one.mdx"))
  await first.last().click()
  await v.page.locator('dialog[role="alertdialog"] button').last().click()
  await v.page.waitForTimeout(400)
  assert.ok(!v.files.has("content/blog/one.mdx"))
  step("deleting asks first")

  await v.page.locator('[data-file="two.mdx"] button').first().click()
  await v.page.waitForTimeout(300)
  await v.page.fill("#admin-title", "تعديل لم يُحفظ")
  await v.page.reload()
  await v.enter(WRITER)
  await v.page.waitForSelector("#admin-title", { state: "attached" })
  await v.go("#content/notebook")
  await v.page.locator('[data-file="two.mdx"] button').first().click()
  await v.page.waitForFunction(() => document.querySelector("#admin-title").value === "تعديل لم يُحفظ")
  await v.page.click("main form [role=status] button")
  await v.page.waitForFunction(() => document.querySelector("#admin-title").value === "نص ثانٍ")
  await v.page.waitForTimeout(200)
  assert.equal(await v.page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("admin.edit")).length), 0)
  step("unsaved changes to a published piece come back after a reload, and can be dropped")
  await v.page.fill("#admin-title", "عنوان جديد")
  await v.page.click("main form button[type=submit]")
  await v.page.waitForTimeout(500)
  assert.match(v.files.get("content/blog/two.mdx"), /عنوان جديد/)
  await v.page.fill("#admin-title", "نص ثالث")
  await v.page.click("#admin-date")
  await v.page.keyboard.press("PageUp")
  await v.page.keyboard.press("ArrowLeft")
  const day = await v.page.evaluate(() => document.activeElement.dataset.day)
  await v.page.keyboard.press("Enter")
  assert.equal(await v.page.evaluate(() => document.activeElement.id), "admin-date")
  await v.page.fill("#admin-body", "كلام")
  await v.go("#home")
  assert.match(await v.page.innerText("main"), /نص ثالث/)
  await v.go("#content/write")
  await v.page.click("main form button[type=submit]")
  await v.page.waitForTimeout(500)
  assert.ok([...v.files].some(([name, t]) => t.includes("نص ثالث") && name.startsWith(`content/blog/${day}-`)))
  step("an entry is edited, a new one is kept while unfinished and then published")

  const count = () => [...v.files.values()].filter((t) => t.includes("ضاع الرد")).length
  await v.page.clock.install()
  await v.write("#content/write")
  await v.page.fill("#admin-title", "ضاع الرد")
  await v.page.fill("#admin-body", "كلام")
  v.state.lose = 1
  await v.page.click("main form button[type=submit]")
  await v.page.waitForSelector("main form [role=alert]")
  await v.page.clock.fastForward("05:00")
  await v.page.click("main form button[type=submit]")
  await v.page.waitForFunction(() => !document.querySelector("#admin-title")?.value)
  assert.equal(count(), 1)
  step("a piece whose answer was lost is not published twice")

  await v.page.fill("#admin-title", "كلام طويل")
  await v.page.fill("#admin-body", "نص لا يجوز أن يضيع")
  const said = new Set()
  for (const status of [500, 502, 429, 401]) {
    v.state.fail = status
    await v.page.click("main form button[type=submit]")
    await v.page.waitForFunction((old) => { const a = document.querySelector("main form [role=alert]"); return a && !old.includes(a.innerText) }, status === 502 ? [] : [...said])
    said.add(await v.page.innerText("main form [role=alert]"))
    assert.equal(await v.page.inputValue("#admin-body"), "نص لا يجوز أن يضيع", `after an answer of ${status}`)
  }
  v.state.fail = 0
  assert.equal(said.size, 3)
  await v.page.reload()
  await v.enter(WRITER)
  await v.write("#content/write")
  assert.equal(await v.page.inputValue("#admin-body"), "نص لا يجوز أن يضيع")
  step("a refused save says the true reason and loses no word, after a reload too")

  const second = await v.page.context().newPage()
  await second.goto(`${base}/admin/`)
  await second.fill("#admin-key", WRITER)
  await second.keyboard.press("Enter")
  await second.waitForSelector("#needs")
  await second.evaluate(() => (location.hash = "#content/write"))
  await second.waitForSelector("#admin-title")
  await v.page.fill("#admin-title", "من النافذة الأولى")
  await second.waitForFunction(() => document.querySelector("#admin-title").value === "من النافذة الأولى")
  await second.fill("#admin-body", "ومن الثانية")
  await v.page.waitForFunction(() => document.querySelector("#admin-body").value === "ومن الثانية")
  assert.equal(await v.page.inputValue("#admin-title"), "من النافذة الأولى")
  await second.close()
  step("two windows keep one unfinished text")
  assert.deepEqual(v.errors, [])
}
for (const colorScheme of ["light", "dark"]) {
  const v = await open({ colorScheme })
  await v.enter(WRITER)
  await v.page.waitForSelector("#needs")
  await v.page.evaluate(axe)
  for (const place of ["home", "content", "content/write", "content/notebook", "content/apps", "content/projects", "content/front", "system", "system/publishing", "system/key"]) {
    await v.go(`#${place}`)
    const faults = await v.page.evaluate(async () => (await window.axe.run("main", { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] })).violations.map((x) => `${x.id}: ${x.nodes[0].html}`))
    assert.deepEqual(faults, [], place)
    for (const width of [320, 390, 840, 1280]) {
      await v.page.setViewportSize({ width, height: 820 })
      assert.ok((await v.page.evaluate(() => document.documentElement.scrollWidth)) <= width, `${place} is wider than ${width}`)
    }
  }
  step(`every screen, ${colorScheme}: accessibility, and four widths`)
  assert.deepEqual(v.errors, [])
}
await browser.close()
