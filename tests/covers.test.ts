import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import { smallCover } from "../lib/covers.ts"

test("every project cover has a small copy that is lighter", () => {
  const dir = new URL("../content/projects/", import.meta.url)
  for (const name of fs.readdirSync(dir)) {
    const cover = fs.readFileSync(new URL(name, dir), "utf8").match(/^coverImage: "(.+)"/m)?.[1]
    if (!cover) continue
    const size = (src: string) => fs.statSync(new URL(`../public${src}`, import.meta.url)).size
    assert.notEqual(smallCover(cover), cover, name)
    assert.ok(size(smallCover(cover)) < size(cover), name)
  }
})
