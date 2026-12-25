"use client"

import { useEffect, useRef, useState } from "react"
import Slider from "@/components/demos/Slider"
import { N, OwnPicture, fetchSample, paint, readGrey } from "@/components/demos/picture"
import { band, spectrumOf, type Grid } from "@/lib/fft"
import { t, type Locale } from "@/i18n"

/** The finest detail there is: the diagonal. */
const FINEST = Math.ceil(Math.hypot(N / 2, N / 2))
/** The sliders move finely among the coarse shapes, where little changes a lot. */
const toWaves = (at: number) => Math.round((at / 100) ** 2 * FINEST)
const toAt = (waves: number) => Math.round(Math.sqrt(waves / FINEST) * 100)

const PRESETS = [
  { id: "all", low: 0, high: 100 },
  { id: "shapes", low: 0, high: toAt(10) },
  { id: "edges", low: toAt(20), high: 100 },
  { id: "middle", low: toAt(5), high: toAt(20) },
] as const

/** The project's idea to try on the page itself: a picture taken apart by frequency, in the visitor's browser. */
export default function FrequencyDemo({ locale }: { locale: Locale }) {
  const d = t(locale).frequencyDemo
  const result = useRef<HTMLCanvasElement>(null)
  const map = useRef<HTMLCanvasElement>(null)
  const [spectrum, setSpectrum] = useState<Grid | null>(null)
  const [low, setLow] = useState(0)
  const [high, setHigh] = useState(100)
  const [numbers, setNumbers] = useState({ share: 1, energy: 1 })
  const [failed, setFailed] = useState(false)

  const load = async (get: () => Promise<Blob>) => {
    setFailed(false)
    try {
      setSpectrum(spectrumOf(await readGrey(await get()), N))
    } catch {
      setFailed(true)
    }
  }
  useEffect(() => void load(fetchSample), [])

  useEffect(() => {
    if (!spectrum) return
    const frame = requestAnimationFrame(() => {
      const from = toWaves(low)
      const to = toWaves(high)
      const kept = band(spectrum, from, to)
      // Without the average brightness the rest swings around zero: shown around middle grey.
      paint(result.current, (i) => kept.grey[i] + (from > 0 ? 128 : 0))
      const strongest = Math.log1p(Math.hypot(spectrum.re[0], spectrum.im[0]))
      paint(map.current, (i) => {
        // The slowest waves in the middle, as spectra are usually drawn.
        const x = ((i % N) + N / 2) % N
        const y = (Math.floor(i / N) + N / 2) % N
        const j = y * N + x
        const w = Math.hypot((i % N) - N / 2, Math.floor(i / N) - N / 2)
        const bright = (Math.log1p(Math.hypot(spectrum.re[j], spectrum.im[j])) / strongest) * 255
        return w >= from && w <= to ? bright : bright * 0.2
      })
      setNumbers({ share: kept.share, energy: kept.energy })
    })
    return () => cancelAnimationFrame(frame)
  }, [spectrum, low, high])

  const percent = (part: number) => (part > 0 && part < 0.001 ? "0.1%" : `${(part * 100).toFixed(part < 0.1 || (part > 0.99 && part < 1) ? 1 : 0)}%`)
  const chosen = PRESETS.find((p) => p.low === low && p.high === high)?.id

  return (
    <section className="card needs-js no-print mt-8 p-4" aria-labelledby="frequency-demo">
      <h2 id="frequency-demo" className="text-ds-title font-ds-display">
        {d.title}
      </h2>
      <p className="mt-2 max-w-3xl text-ds-body text-ds-fg-secondary">{d.lead}</p>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-3 self-start">
          {[
            { ref: result, name: d.result, alt: d.resultAlt },
            { ref: map, name: d.map, alt: d.mapAlt },
          ].map((c) => (
            <figure key={c.name}>
              <canvas ref={c.ref} width={N} height={N} role="img" aria-label={c.alt} className="aspect-square w-full rounded-control bg-ds-sunken" />
              <figcaption className="mt-2 text-ds-ui text-ds-fg-secondary">{c.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="min-w-0">
          <div role="group" aria-label={d.presets} className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={chosen === p.id}
                onClick={() => {
                  setLow(p.low)
                  setHigh(p.high)
                }}
                className="chip-filter"
              >
                {d[p.id]}
              </button>
            ))}
          </div>
          <Slider label={d.from} value={low} text={d.waves(toWaves(low))} onValue={(v) => setLow(Math.min(v, high))} />
          <Slider label={d.to} value={high} text={d.waves(toWaves(high))} onValue={(v) => setHigh(Math.max(v, low))} />
          <p className="mt-4 text-ds-body" aria-live="polite">
            {d.numbers(percent(numbers.share), percent(numbers.energy))}
          </p>
          <OwnPicture locale={locale} failed={failed} onFile={(f) => void load(async () => f)} />
        </div>
      </div>
    </section>
  )
}
