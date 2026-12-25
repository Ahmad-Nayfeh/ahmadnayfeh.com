import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { addNoise, blur, chance, edges, median, psnr, type Chance } from "../lib/filters.ts"

// What the Python library itself gives for the same picture (notebook-code/project-checks/dip_filters.py).
const cases = JSON.parse(readFileSync(new URL("./filters-cases.json", import.meta.url), "utf8"))
const n = 32
const u8 = (a: number[]) => Uint8Array.from(a)
const furthest = (a: Uint8Array, b: number[]) => a.reduce((m, v, i) => Math.max(m, Math.abs(v - b[i])), 0)

test("the steps give the numbers of DIP-Lib", () => {
  for (const kind of ["gaussian", "salt"]) {
    const noisy = u8(cases.noisy[kind])
    for (const size of [3, 5, 7, 9]) {
      assert.equal(furthest(median(noisy, n, size), cases.median[`${kind} ${size}`]), 0, `median ${size}`)
      // OpenCV rounds its weights to 1/256.
      assert.ok(furthest(blur(noisy, n, size), cases.blur[`${kind} ${size}`]) <= 1, `blur ${size}`)
    }
    assert.equal(furthest(edges(noisy, n), cases.edges[kind]), 0)
    assert.ok(Math.abs(psnr(u8(cases.picture), noisy) - cases.psnr[kind]) < 1e-9)
  }
})

test("noise has the asked strength", () => {
  const flat = new Uint8Array(40000).fill(128)
  const c: Chance = chance(flat.length)
  const spread = Math.sqrt(addNoise(flat, "gaussian", 0.1, c).reduce((s, v) => s + (v - 127.5) ** 2, 0) / flat.length)
  assert.ok(Math.abs(spread - 25.5) < 0.8, String(spread))
  const salted = addNoise(flat, "salt", 0.2, c)
  const share = (v: number) => salted.filter((x) => x === v).length / flat.length
  assert.ok(Math.abs(share(0) - 0.1) < 0.01 && Math.abs(share(255) - 0.1) < 0.01)
  assert.equal(addNoise(flat, "salt", 0, c), flat)
})
