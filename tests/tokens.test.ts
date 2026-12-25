import test from "node:test"
import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"

const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(`${dir}/${f.name}`) : /\.(css|tsx?)$/.test(f.name) ? [`${dir}/${f.name}`] : []))

test("every design token that is used exists: a browser drops an unknown one without a word", () => {
  const code = [...files("app"), ...files("components"), "tailwind.config.ts"].map((f) => readFileSync(f, "utf8")).join("\n")
  const defined = new Set([...code.matchAll(/(--ds-[\w-]+)["']?\s*:/g)].map((m) => m[1]))
  const missing = [...new Set([...code.matchAll(/var\((--ds-[\w-]+)/g)].map((m) => m[1]))].filter((name) => !defined.has(name))
  assert.deepEqual(missing, [])
})
