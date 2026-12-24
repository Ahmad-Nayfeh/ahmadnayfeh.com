import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { CLASSES, WINDOW, classify, modelFrom, noise } from "../lib/cnn.ts"

const read = (name: string) => new Uint8Array(readFileSync(new URL(`../public/images/projects/ai-bearing-diagnosis/${name}`, import.meta.url))).buffer
const model = modelFrom(read("model.bin"))
const all = new Int16Array(read("signals.bin"))
const signal = (i: number) => Float32Array.from(all.subarray(i * WINDOW, (i + 1) * WINDOW), (v) => v / 2048)
const answer = (w: Float32Array) => {
  const shares = classify(model, w)
  assert.ok(Math.abs(shares.reduce((a, b) => a + b) - 1) < 1e-6)
  return CLASSES[shares.indexOf(Math.max(...shares))]
}

test("the network knows the four recordings", () => {
  assert.deepEqual(CLASSES.map((_, i) => answer(signal(i))), [...CLASSES])
})

test("full noise makes a healthy bearing look faulty, as in the project's table", () => {
  const extra = noise(WINDOW, 1)
  assert.equal(answer(signal(CLASSES.indexOf("normal")).map((v, i) => v + extra[i] * 0.867)), "inner")
})

test("noise has an average of 0 and a spread of 1", () => {
  const n = noise(100_000, 5)
  const mean = n.reduce((a, b) => a + b) / n.length
  assert.ok(Math.abs(mean) < 0.02)
  assert.ok(Math.abs(Math.sqrt(n.reduce((a, b) => a + (b - mean) ** 2, 0) / n.length) - 1) < 0.02)
})
