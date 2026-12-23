// This repository is public; the design-system repository is private and its guides describe private
// apps. Run this right after ds-sync: it removes the vendored guides and their checksum lines, so only
// the tokens, the fonts and the checking tool are published here.
//
//   node ../design-system/tools/ds-sync.mjs --app-root . && node scripts/ds-public.mjs
import { readFileSync, rmSync, writeFileSync } from "node:fs"

const drop = ["design-system/AGENTS.md", "design-system/CHANGELOG.md", "design-system/docs"]
for (const path of drop) rmSync(path, { recursive: true, force: true })
const sums = "design-system/CHECKSUMS.sha256"
const kept = readFileSync(sums, "utf8").split("\n").filter((line) => !drop.some((path) => line.slice(66) === path || line.slice(66).startsWith(`${path}/`)))
writeFileSync(sums, kept.join("\n"))
