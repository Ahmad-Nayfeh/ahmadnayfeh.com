/**
 * The steps of DIP-Lib that run on its project page, on grey pictures of n x n with values 0 to 255.
 * They give the numbers of the Python library (OpenCV and scikit-image): tests/filters.test.ts.
 */
export type Grey = Uint8Array

/** Chance, drawn once for a picture, so that moving a slider changes the strength and not the pattern. */
export interface Chance {
  /** Normal, mean 0 and deviation 1. */
  normal: Float64Array
  /** Even between 0 and 1: which dots are hit, and whether they turn white or black. */
  hit: Float64Array
  side: Float64Array
}

export function chance(size: number, random: () => number = Math.random): Chance {
  const even = () => Float64Array.from({ length: size }, random)
  return { normal: Float64Array.from({ length: size }, () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random())), hit: even(), side: even() }
}

/** `level`: the deviation as a part of the full range (gaussian), or the share of dots that are hit (salt). */
export function addNoise(picture: Grey, kind: "gaussian" | "salt", level: number, c: Chance): Grey {
  if (level === 0) return picture
  return picture.map((v, i) => {
    if (kind === "gaussian") return Math.trunc(Math.min(1, Math.max(0, v / 255 + level * c.normal[i])) * 255)
    return c.hit[i] <= level ? (c.side[i] <= 0.5 ? 255 : 0) : v
  })
}

/** The neighbour past the edge, as OpenCV's default does it: mirrored, the edge itself not repeated. */
const mirror = (i: number, n: number) => (i < 0 ? -i : i >= n ? 2 * n - 2 - i : i)

/** Gaussian blur with an odd window; the deviation follows from the size by OpenCV's own rule. */
export function blur(picture: Grey, n: number, size: number): Grey {
  const r = (size - 1) / 2
  const sigma = 0.3 * (r - 1) + 0.8
  const weights = Array.from({ length: size }, (_, i) => Math.exp(-((i - r) ** 2) / (2 * sigma * sigma)))
  const total = weights.reduce((a, b) => a + b)
  const across = new Float64Array(n * n)
  const out = new Uint8Array(n * n)
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) for (let k = 0; k < size; k++) across[y * n + x] += (weights[k] / total) * picture[y * n + mirror(x + k - r, n)]
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let sum = 0
      for (let k = 0; k < size; k++) sum += (weights[k] / total) * across[mirror(y + k - r, n) * n + x]
      out[y * n + x] = Math.round(sum)
    }
  return out
}

/** The middle value of each window; past the edge the edge is repeated. */
export function median(picture: Grey, n: number, size: number): Grey {
  const r = (size - 1) / 2
  const inside = (i: number) => Math.min(n - 1, Math.max(0, i))
  const window = new Uint8Array(size * size)
  const out = new Uint8Array(n * n)
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let at = 0
      for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) window[at++] = picture[inside(y + j) * n + inside(x + i)]
      out[y * n + x] = window.sort()[(size * size - 1) / 2]
    }
  return out
}

/** Sobel in both directions, scaled to 0-255 and cut at 50: white where there is an edge. The library's default. */
export function edges(picture: Grey, n: number): Grey {
  const at = (x: number, y: number) => picture[mirror(y, n) * n + mirror(x, n)]
  const size = Float64Array.from({ length: n * n }, (_, i) => {
    const x = i % n
    const y = (i - x) / n
    const right = at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1)
    const left = at(x - 1, y - 1) + 2 * at(x - 1, y) + at(x - 1, y + 1)
    const below = at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1)
    const above = at(x - 1, y - 1) + 2 * at(x, y - 1) + at(x + 1, y - 1)
    return Math.abs(right - left) + Math.abs(below - above)
  })
  let [low, high] = [Infinity, 0]
  for (const v of size) [low, high] = [Math.min(low, v), Math.max(high, v)]
  return Uint8Array.from(size, (v) => (high > low && Math.trunc(((v - low) * 255) / (high - low)) > 50 ? 255 : 0))
}

/** How close two pictures are, in decibels: higher is closer, Infinity when they are the same. */
export function psnr(a: Grey, b: Grey): number {
  let sum = 0
  for (let i = 0; i < a.length; i++) sum += (a[i] - b[i]) ** 2
  return 10 * Math.log10((255 * 255 * a.length) / sum)
}
