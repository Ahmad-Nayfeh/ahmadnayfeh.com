// Makes the picture shown when a page is shared (WhatsApp, LinkedIn, X): og/<locale>/<key>.jpg, 1200 x 630,
// one per page and language, from the built site. Also public/apple-touch-icon.png, from app/icon.svg.
//
//   pnpm build && node scripts/og.mjs && pnpm build     into public/og/: after adding an app, project or entry
//   node scripts/og.mjs --out                           into out/og/: every publish does this (deploy.yml), so a
//                                                       changed title, sentence or screenshot is never shown old
//
// Only pictures whose content changed are made: scripts/og.json keeps a fingerprint of what each was made from.
// A page without its own card uses the home card. Uses the Chrome of the machine, or the browser at $CHROME.
import { createHash } from "node:crypto"
import { readdirSync, readFileSync, mkdirSync, existsSync, writeFileSync } from "node:fs"
import { extname, join } from "node:path"
import { chromium } from "playwright-core"

const toOut = process.argv.includes("--out")
const target = toOut ? "out" : "public"
const data = (file) => {
  const type = { ".woff2": "font/woff2", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml" }[extname(file)]
  return `data:${type};base64,${readFileSync(file).toString("base64")}`
}
const font = (name, file, weight) => `@font-face{font-family:${name};font-weight:${weight};src:url(${data(`public/fonts/${file}.woff2`)})}`
// The light theme's colours, from the design system.
const color = (name) => readFileSync("app/ds/tokens.ts", "utf8").match(new RegExp(`${name}: "(#\\w+)"`))[1]
const [canvas, surface, ink, quiet, faint, accent] = ["bgCanvas", "bgSunken", "textPrimary", "textSecondary", "textTertiary", "accentSolid"].map(color)
const css = `${font("FuL", "fustat-200-800-latin", "200 800")}${font("FuA", "fustat-200-800-arabic", "200 800")}${font("PlL", "ibm-plex-sans-arabic-400-latin", 400)}${font("PlA", "ibm-plex-sans-arabic-400-arabic", 400)}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;color:${ink};font:400 28px/1.45 PlL,PlA;background:${canvas};display:flex}
.t{flex:1;padding:56px 64px;display:flex;flex-direction:column;min-width:0}.k{display:flex;align-items:center;gap:12px;font-size:24px;color:${quiet}}.k i{width:12px;height:12px;border-radius:50%;background:${accent}}
.m{margin:auto 0}h1{font:700 88px/1.1 FuL,FuA;text-wrap:balance}[lang=ar] h1{line-height:1.3}h1.l{font-size:58px;line-height:1.15}[lang=ar] h1.l{font-size:50px;line-height:1.4}
p{margin-top:24px;max-width:21em;color:${quiet};display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}.i{width:104px;height:104px;border-radius:24px;margin-bottom:24px;display:block}
.p{width:470px;margin:56px 0;border-radius:14px 0 0 14px;background:${surface} top center/cover}[lang=ar] .p{border-radius:0 14px 14px 0}.o{font:700 56px/1.3 FuL,FuA;color:${faint};margin-top:4px}`
const esc = (s) => s.replace(/[&<]/g, (c) => (c === "&" ? "&amp;" : "&lt;"))
const unesc = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")

const jobs = []
for (const locale of ["en", "ar"]) {
  const base = locale === "ar" ? "out/ar" : "out"
  const add = (key, dir, extra = {}) => {
    const file = join(base, dir, "index.html")
    if (!existsSync(file)) return
    const html = readFileSync(file, "utf8")
    const h1 = html.match(/<h1([^>]*)>([\s\S]*?)<\/h1>/)
    // The title of a writing sits in a block that carries its language (components/PageHeader.tsx).
    const lang = html.match(/<div lang="(\w+)" dir="\w+"><h1/)?.[1] ?? locale
    const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ""
    jobs.push({ out: `og/${locale}/${key}.jpg`, lang, title: unesc(h1[2].replace(/<[^>]+>/g, "")).trim(), desc: unesc(desc), ...extra(html) })
  }
  const none = () => ({})
  add("home", ".", () => ({ other: locale === "en" ? "أحمد نايفه" : "Ahmad Nayfeh" }))
  for (const k of ["apps", "projects", "notebook", "about"]) add(k, k, none)
  const slugs = (d) => readdirSync(join(base, d), { withFileTypes: true }).filter((e) => e.isDirectory() && existsSync(join(base, d, e.name, "index.html"))).map((e) => e.name)
  const picture = (html, re) => { const m = html.match(re)?.[1]; return m && existsSync(join("public", m)) ? join("public", m) : undefined }
  for (const s of slugs("apps")) {
    const icon = ["png", "webp", "svg"].map((e) => `public/images/apps/icons/${s}.${e}`).find(existsSync)
    // A "card" picture has its own title in it, so the app's home screen is shown instead when there is one.
    const pic = [`${s}/home`, `${s}/main`, `${s}/phone-home`, `${s}-shot`, `${s}-card`].map((e) => `public/images/apps/${e}.webp`).find(existsSync)
    add(`app-${s}`, `apps/${s}`, () => ({ icon, pic }))
  }
  for (const s of slugs("projects")) add(`project-${s}`, `projects/${s}`, (h) => ({ pic: picture(h, /src="(\/images\/projects\/[^"]+)"/) }))
  for (const s of slugs("notebook")) add(`post-${s}`, `notebook/${s}`, none)
  mkdirSync(`${target}/og/${locale}`, { recursive: true })
}

const markup = (j) => {
  const text = j.icon || j.pic ? j.desc.length < 200 : true
  return `<!doctype html><html lang="${j.lang}" dir="${j.lang === "ar" ? "rtl" : "ltr"}"><style>${css}</style><div class="t"><div class="k" dir="ltr" style="justify-content:${j.lang === "ar" ? "flex-end" : "flex-start"}"><i></i>ahmadnayfeh.com</div><div class="m">${j.icon ? `<img class="i" src="${data(j.icon)}">` : ""}<h1 class="${j.title.length > 16 ? "l" : ""}">${esc(j.title)}</h1>${j.other ? `<div class="o">${j.other}</div>` : ""}${text ? `<p style="${j.pic ? "" : "max-width:31em"}">${esc(j.desc)}</p>` : ""}</div></div>${j.pic ? `<div class="p" style="background-image:url(${data(j.pic)})"></div>` : ""}</html>`
}

const known = JSON.parse(readFileSync("scripts/og.json", "utf8"))
const now = Object.fromEntries(jobs.map((j) => [j.out, createHash("sha256").update(markup(j)).digest("hex").slice(0, 16)]))
const stale = jobs.filter((j) => known[j.out] !== now[j.out] || !existsSync(join("public", j.out)))
console.log(stale.length === 0 ? `All ${jobs.length} sharing pictures are current` : `Making ${stale.length} of ${jobs.length}: ${stale.map((j) => j.out).join(", ")}`)

if (stale.length > 0) {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" })
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
      for (let j; (j = stale.shift()); ) {
        await page.setContent(markup(j))
        await page.evaluate(() => document.fonts.ready)
        await page.screenshot({ path: join(target, j.out), type: "jpeg", quality: 82 })
      }
    }),
  )
  if (!toOut) {
    // iPhones cut the corners themselves, so the tile's colour fills the whole square.
    const icon = await browser.newPage({ viewport: { width: 180, height: 180 } })
    await icon.setContent(`<style>*{margin:0}img{width:180px;height:180px;display:block}body{background:${accent}}</style><img src="${data("app/icon.svg")}">`)
    await icon.screenshot({ path: "public/apple-touch-icon.png" })
  }
  await browser.close()
}
if (!toOut) writeFileSync("scripts/og.json", JSON.stringify(now, null, 1) + "\n")
