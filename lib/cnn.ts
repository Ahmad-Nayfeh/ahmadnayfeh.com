/** A small 1D convolutional network in the browser, for the experiment on the bearing project's page: three convolutions, two full layers. */

export const WINDOW = 2048
export const CLASSES = ["ball", "inner", "normal", "outer"] as const

/** `out` rows of weights, each over `inp` channels of `size` samples. A full layer is a convolution of size 1. */
interface Layer { out: number; inp: number; size: number; stride: number; pad: number; pool: number; weights: Float32Array; bias: Float32Array }

const SHAPES = [
  { out: 16, inp: 1, size: 32, stride: 4, pad: 14, pool: 4 },
  { out: 32, inp: 16, size: 16, stride: 2, pad: 7, pool: 4 },
  { out: 64, inp: 32, size: 8, stride: 1, pad: 3, pool: 2 },
  { out: 128, inp: 448, size: 1, stride: 1, pad: 0, pool: 1 },
  { out: 4, inp: 128, size: 1, stride: 1, pad: 0, pool: 1 },
]

/** The file: for each layer a step per row (float32), the biases (float32), then the weights as whole steps (int8). */
export function modelFrom(file: ArrayBuffer): Layer[] {
  const view = new DataView(file)
  let at = 0
  const floats = (n: number) => Float32Array.from({ length: n }, () => view.getFloat32((at += 4) - 4, true))
  const layers = SHAPES.map((s) => {
    const steps = floats(s.out)
    const bias = floats(s.out)
    const row = s.inp * s.size
    const weights = Float32Array.from(new Int8Array(file, at, s.out * row), (w, i) => w * steps[Math.floor(i / row)])
    at += s.out * row
    return { ...s, weights, bias }
  })
  if (at !== file.byteLength) throw new Error("The model file has another size")
  return layers
}

function run({ out, inp, size, stride, pad, pool, weights, bias }: Layer, x: Float32Array, last: boolean): Float32Array {
  const length = x.length / inp
  const steps = Math.floor((length + 2 * pad - size) / stride) + 1
  const pooled = Math.floor(steps / pool)
  const y = new Float32Array(out * pooled)
  for (let o = 0; o < out; o++) {
    for (let p = 0; p < pooled; p++) {
      let best = -Infinity
      for (let s = p * pool; s < (p + 1) * pool; s++) {
        const start = s * stride - pad
        const from = Math.max(0, -start)
        const to = Math.min(size, length - start)
        let sum = bias[o]
        for (let i = 0; i < inp; i++) {
          const w = (o * inp + i) * size
          const a = i * length + start
          for (let k = from; k < to; k++) sum += weights[w + k] * x[a + k]
        }
        if (sum > best) best = sum
      }
      y[o * pooled + p] = last || best > 0 ? best : 0
    }
  }
  return y
}

/** The share the network gives each of CLASSES for one window. */
export function classify(model: Layer[], window: Float32Array): number[] {
  const scores = model.reduce((x, layer, i) => run(layer, x, i === model.length - 1), window)
  const top = Math.max(...scores)
  const parts = Array.from(scores, (s) => Math.exp(s - top))
  const all = parts.reduce((a, b) => a + b)
  return parts.map((p) => p / all)
}

/** Noise with an average of 0 and a spread of 1, the same for the same seed. */
export function noise(n: number, seed: number): Float32Array {
  let a = seed
  const next = () => {
    a = (a + 0x6d2b79f5) | 0
    let v = Math.imul(a ^ (a >>> 15), 1 | a)
    v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v
    return ((v ^ (v >>> 14)) >>> 0) / 4294967296
  }
  return Float32Array.from({ length: n }, () => Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next()))
}
