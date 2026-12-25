/**
 * Fails when a package the site is built with has a licence nobody has looked at.
 * Run: node scripts/licence-check.mjs (part of check.yml)
 */
import { execSync } from "node:child_process"

const FREE = new Set(["MIT", "ISC", "0BSD", "BSD-2-Clause", "BSD-3-Clause", "Apache-2.0", "Python-2.0", "CC0-1.0", "Unlicense", "BlueOak-1.0.0"])
/** Allowed by name: they work while the site is built, and nothing of them reaches a visitor. */
const BUILD_ONLY = [/^@img\/sharp-/, /^next-mdx-remote$/, /^caniuse-lite$/]

const found = JSON.parse(execSync("pnpm licenses list --prod --json", { maxBuffer: 1 << 28 }).toString())
const packages = Object.entries(found).flatMap(([licence, list]) => list.map((p) => ({ licence, name: p.name })))
const bad = packages.filter((p) => !FREE.has(p.licence) && !BUILD_ONLY.some((r) => r.test(p.name)))
for (const p of bad) console.error(`${p.name}: ${p.licence}`)
if (!packages.length) console.error("No package was read")
if (bad.length || !packages.length) process.exit(1)
console.log(`${packages.length} packages, all with a known free licence`)
