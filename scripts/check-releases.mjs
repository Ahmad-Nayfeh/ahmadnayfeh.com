// Is every download exactly the file its latest.json describes? The installed apps compare the size and
// the SHA-256 before they update, so a mismatch would leave every user without updates.
//   node scripts/check-releases.mjs         the files in public/apps/ (runs before each publish)
//   node scripts/check-releases.mjs --live  the files on the site (runs daily, watch.yml)
import { createHash } from "node:crypto"
import { existsSync, readdirSync, readFileSync } from "node:fs"

const site = "https://ahmadnayfeh.com"
const live = process.argv.includes("--live")
const problems = []

async function read(path) {
  if (!live) return existsSync(`public${path}`) ? readFileSync(`public${path}`) : null
  const res = await fetch(site + path, { signal: AbortSignal.timeout(120_000), cache: "no-store" })
  return res.ok ? Buffer.from(await res.arrayBuffer()) : null
}

let files = 0
for (const slug of readdirSync("public/apps")) {
  if (!existsSync(`public/apps/${slug}/latest.json`)) continue
  const text = await read(`/apps/${slug}/latest.json`)
  let data
  try {
    data = JSON.parse(text)
  } catch {
    problems.push(`${slug}: latest.json is missing or is not JSON`)
    continue
  }
  // One release, or several under their names ("tv", "mobile", "kit").
  const releases = data?.url ? { "": data } : Object.fromEntries(Object.entries(data ?? {}).filter(([, v]) => v?.url))
  if (Object.keys(releases).length === 0) problems.push(`${slug}: latest.json names no file`)
  for (const [key, r] of Object.entries(releases)) {
    const name = [slug, key].filter(Boolean).join("/")
    if (!r.url.startsWith(`${site}/apps/${slug}/`)) {
      problems.push(`${name}: the address is outside /apps/${slug}/ (${r.url})`)
      continue
    }
    const file = await read(new URL(r.url).pathname)
    files++
    if (!file) problems.push(`${name}: ${r.url} does not exist`)
    else if (r.size !== undefined && file.length !== r.size) problems.push(`${name}: ${file.length} bytes, latest.json says ${r.size}`)
    else if (r.sha256 && createHash("sha256").update(file).digest("hex") !== r.sha256.toLowerCase()) problems.push(`${name}: the SHA-256 differs from latest.json`)
  }
}
problems.forEach((p) => console.error(`::error::${p}`))
console.log(problems.length ? `${problems.length} problem(s)` : `OK: ${files} files match their latest.json`)
process.exit(problems.length ? 1 : 0)
