import test from "node:test"
import assert from "node:assert/strict"
import { fetchFile } from "../lib/fetch-file.ts"

/** Runs one fetchFile against a server that gives these answers in turn; tells what was asked and how it ended. */
async function run(answers: (number | "offline")[]) {
  const real = globalThis.fetch
  const asked: string[] = []
  globalThis.fetch = (async (url: string) => {
    asked.push(url)
    const next = answers.shift()
    if (next === undefined || next === "offline") throw new TypeError("offline")
    return new Response("x", { status: next })
  }) as typeof fetch
  try {
    return { asked, ok: await fetchFile("/search/ar.json").then((r) => r.ok, () => false) }
  } finally {
    globalThis.fetch = real
  }
}

test("a file that is there is asked for once", async () => {
  assert.deepEqual(await run([200]), { asked: ["/search/ar.json"], ok: true })
})

test("a missing file or a broken line: asked again under a fresh spelling", async () => {
  assert.deepEqual(await run([404, "offline", 200]), { asked: ["/search/ar.json", "/search//ar.json", "/search///ar.json"], ok: true })
})

test("after three tries it says so", async () => {
  const { asked, ok } = await run([404, 404, 404, 200])
  assert.equal(ok, false)
  assert.equal(asked.length, 3)
})
