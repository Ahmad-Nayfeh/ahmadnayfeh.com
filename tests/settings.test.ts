import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import { parseSettings, serializeSettings } from "../lib/settings-shape.ts"

const raw = JSON.parse(fs.readFileSync(new URL("../content/site-settings.json", import.meta.url), "utf8"))

test("saving the settings without a change keeps them", () => {
  assert.deepEqual(JSON.parse(serializeSettings(parseSettings(raw), raw)), raw)
})

test("a broken or empty file does not break the site", () => {
  for (const bad of [null, [], "x", {}, { hidden: 3 }, { hidden: { apps: "voxa" }, home: { apps: [1, null] } }]) assert.doesNotThrow(() => parseSettings(bad))
  assert.deepEqual(parseSettings(undefined), parseSettings({}))
})

test("fields this version does not know are kept", () => {
  const out = JSON.parse(serializeSettings(parseSettings(raw), { ...raw, later: { a: 1 } }))
  assert.deepEqual(out.later, { a: 1 })
})
