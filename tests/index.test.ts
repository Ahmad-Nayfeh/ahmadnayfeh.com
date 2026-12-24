import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync } from "node:fs"

const index = readFileSync("INDEX.md", "utf8")
const named = [...index.matchAll(/^\| (.+?) \|/gm)].flatMap((row) => [...row[1].matchAll(/`([^`]+)`/g)].map((m) => m[1]))

test("INDEX.md names only what exists", () => {
  assert.deepEqual(named.filter((p) => !p.includes("<") && !existsSync(p)), [])
})

test("INDEX.md names every script, document and shared part", () => {
  const files = ["scripts", "docs", "components"].flatMap((dir) => readdirSync(dir, { withFileTypes: true }).filter((e) => e.isFile()).map((e) => `${dir}/${e.name}`))
  assert.deepEqual(files.filter((f) => !named.includes(f)), [])
})
