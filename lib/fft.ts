/** The Fourier transform of a square grey picture and its inverse, for the experiment on a project page. */

/** A picture of N x N, N a power of two: the real and the imaginary part, row after row. */
export interface Grid {
  n: number
  re: Float64Array
  im: Float64Array
}

/** One row or column in place: `at` is the first element, `step` the distance to the next. */
function line(re: Float64Array, im: Float64Array, n: number, at: number, step: number, sign: number) {
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1
    for (; j & bit; bit >>= 1) j ^= bit
    j ^= bit
    if (i < j) {
      const a = at + i * step
      const b = at + j * step
      ;[re[a], re[b]] = [re[b], re[a]]
      ;[im[a], im[b]] = [im[b], im[a]]
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const half = len >> 1
    for (let k = 0; k < half; k++) {
      const c = Math.cos((2 * Math.PI * k) / len)
      const s = (sign * Math.sin((2 * Math.PI * k) / len))
      for (let i = k; i < n; i += len) {
        const a = at + i * step
        const b = a + half * step
        const x = re[b] * c - im[b] * s
        const y = re[b] * s + im[b] * c
        re[b] = re[a] - x
        im[b] = im[a] - y
        re[a] += x
        im[a] += y
      }
    }
  }
}

function transform({ n, re, im }: Grid, sign: number): Grid {
  const out = { n, re: re.slice(), im: im.slice() }
  for (let i = 0; i < n; i++) line(out.re, out.im, n, i * n, 1, sign)
  for (let i = 0; i < n; i++) line(out.re, out.im, n, i, n, sign)
  return out
}

export const spectrumOf = (grey: ArrayLike<number>, n: number): Grid => transform({ n, re: Float64Array.from(grey), im: new Float64Array(n * n) }, -1)

/** Waves across the picture at a place of the spectrum; 0 is the average brightness. */
export function waves(i: number, n: number) {
  const x = i % n
  const y = (i - x) / n
  return Math.hypot(x > n / 2 ? x - n : x, y > n / 2 ? y - n : y)
}

/**
 * The picture made only of the frequencies from `low` to `high` waves across it. `share` is the part of
 * the frequencies kept, `energy` the part of the picture's variation they carry (0 to 1; the average
 * brightness is not variation and is left out).
 */
export function band(spectrum: Grid, low: number, high: number): { grey: Float64Array; share: number; energy: number } {
  const { n } = spectrum
  const kept = { n, re: spectrum.re.slice(), im: spectrum.im.slice() }
  let count = 0
  let part = 0
  let whole = 0
  for (let i = 0; i < n * n; i++) {
    const power = i === 0 ? 0 : spectrum.re[i] ** 2 + spectrum.im[i] ** 2
    whole += power
    const w = waves(i, n)
    if (w >= low && w <= high) {
      count++
      part += power
    } else kept.re[i] = kept.im[i] = 0
  }
  const { re } = transform(kept, 1)
  for (let i = 0; i < re.length; i++) re[i] /= n * n
  return { grey: re, share: count / (n * n), energy: whole ? part / whole : 0 }
}
