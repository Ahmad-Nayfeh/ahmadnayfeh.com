import test from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { pairs } from "../lib/pairs.ts"
import { demoSlugs } from "../lib/demos.ts"

test("every pair and experiment names pages that exist", () => {
  const posts = readdirSync("content/blog").filter((f) => f.endsWith(".mdx")).map((f) => /^slug:\s*"?([^"\n]+)/m.exec(readFileSync(`content/blog/${f}`, "utf8"))?.[1] ?? f.replace(".mdx", ""))
  for (const p of pairs) assert.ok(posts.includes(p.post), p.post)
  for (const slug of [...pairs.map((p) => p.project), ...demoSlugs]) assert.ok(existsSync(`content/projects/${slug}.md`), slug)
})
