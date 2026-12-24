import test from "node:test"
import assert from "node:assert/strict"
import { band, spectrumOf, waves } from "../lib/fft.ts"

const n = 32
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, `${a} is not ${b}`)
/** Two wave patterns on an average of 100: 3 waves across (amplitude 20) and 10 down (amplitude 5). */
const slow = (i: number) => 20 * Math.cos((2 * Math.PI * 3 * (i % n)) / n)
const fine = (i: number) => 5 * Math.sin((2 * Math.PI * 10 * Math.floor(i / n)) / n)
const picture = Array.from({ length: n * n }, (_, i) => 100 + slow(i) + fine(i))

test("everything kept gives the picture back", () => {
  const all = band(spectrumOf(picture, n), 0, 100)
  picture.forEach((v, i) => near(all.grey[i], v))
  near(all.share, 1)
  near(all.energy, 1)
})

test("a band holds exactly the waves inside it", () => {
  const s = spectrumOf(picture, n)
  const low = band(s, 0, 5)
  const high = band(s, 5, 100)
  picture.forEach((_, i) => {
    near(low.grey[i], 100 + slow(i))
    near(high.grey[i], fine(i))
  })
  // The energy goes with the square of the amplitude: 400 to 25.
  near(low.energy, 400 / 425)
  near(high.energy, 25 / 425)
})

test("waves are counted from the nearest corner", () => {
  assert.equal(waves(0, n), 0)
  assert.equal(waves(n - 1, n), 1)
  assert.equal(waves(n * (n - 3), n), 3)
})
