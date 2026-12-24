// Runs in the publish after `pnpm build`. GitHub Pages replaces the whole site at once, but a browser
// may use a page it fetched up to ten minutes ago, and an open tab may be hours old. Such a page asks for
// the styles and scripts of the previous version, whose names are gone: it would show without its design.
// So each publish also carries the hashed files of the versions of the last week. The list of what was
// published, with the day each file was last current, is out/_next/static/kept.json.
// Whatever goes wrong here never stops a publish.
//
//   node scripts/keep-old-files.mjs [https://ahmadnayfeh.com]
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"

const site = process.argv[2] ?? "https://ahmadnayfeh.com"
const DAYS = 7
const today = new Date().toISOString().slice(0, 10)
const oldest = new Date(Date.now() - DAYS * 864e5).toISOString().slice(0, 10)
const LIST = "_next/static/kept.json"
const ours = (path) => /^_next\/static\/(?:chunks|css|media)\/[\w()[\]./-]+\.(?:js|css|woff2)$/.test(path) && !path.includes("..")

const list = {}
for (const dir of ["chunks", "css", "media"]) {
  const root = `out/_next/static/${dir}`
  if (!existsSync(root)) continue
  for (const name of readdirSync(root, { recursive: true })) {
    const path = `_next/static/${dir}/${name}`
    if (ours(path)) list[path] = today
  }
}

let kept = 0
try {
  const answer = await fetch(`${site}/${LIST}`, { cache: "no-store", signal: AbortSignal.timeout(15000) })
  const before = answer.ok ? await answer.json() : {}
  for (const [path, day] of Object.entries(before)) {
    if (list[path] || !ours(path) || typeof day !== "string" || day < oldest) continue
    const file = await fetch(`${site}/${encodeURI(path)}`, { signal: AbortSignal.timeout(15000) }).catch(() => null)
    if (!file?.ok) continue
    mkdirSync(dirname(join("out", path)), { recursive: true })
    writeFileSync(join("out", path), Buffer.from(await file.arrayBuffer()))
    list[path] = day
    kept++
  }
} catch (e) {
  console.warn(`keep-old-files: ${e.message}; publishing without older files`)
}
writeFileSync(join("out", LIST), JSON.stringify(list))
console.log(`keep-old-files: ${Object.keys(list).length - kept} current, ${kept} from earlier versions`)
