"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Slider from "@/components/demos/Slider"
import { N, OwnPicture, fetchSample, paint, readGrey } from "@/components/demos/picture"
import { addNoise, blur, chance, edges, median, psnr, type Grey } from "@/lib/filters"
import { t, type Locale } from "@/i18n"

const NOISES = ["salt", "gaussian"] as const
const FILTERS = ["none", "median", "blur"] as const

/** DIP-Lib's idea to try on the page itself: spoil a picture, clean it, and see what is left of its edges. */
export default function FiltersDemo({ locale }: { locale: Locale }) {
  const d = t(locale).filtersDemo
  const canvases = useRef<Record<string, HTMLCanvasElement | null>>({})
  const [picture, setPicture] = useState<Grey | null>(null)
  const [noise, setNoise] = useState<(typeof NOISES)[number]>("salt")
  const [level, setLevel] = useState(10)
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("none")
  const [step, setStep] = useState(0)
  const [close, setClose] = useState<{ noisy: number; cleaned: number } | null>(null)
  const [failed, setFailed] = useState(false)
  const dice = useMemo(() => chance(N * N), [])
  const size = 3 + 2 * step

  const load = async (get: () => Promise<Blob>) => {
    setFailed(false)
    try {
      setPicture(Uint8Array.from(await readGrey(await get()), Math.round))
    } catch {
      setFailed(true)
    }
  }
  useEffect(() => void load(fetchSample), [])

  useEffect(() => {
    if (!picture) return
    const frame = requestAnimationFrame(() => {
      const noisy = addNoise(picture, noise, level / 100, dice)
      const cleaned = filter === "none" ? noisy : (filter === "median" ? median : blur)(noisy, N, size)
      const found = edges(cleaned, N)
      for (const [name, grey] of Object.entries({ original: picture, noisy, cleaned, edges: found })) paint(canvases.current[name], (i) => grey[i])
      setClose({ noisy: psnr(picture, noisy), cleaned: psnr(picture, cleaned) })
    })
    return () => cancelAnimationFrame(frame)
  }, [picture, noise, level, filter, size, dice])

  const choices = <T extends string>(name: string, all: readonly T[], value: T, set: (v: T) => void) => (
    <div role="group" aria-label={name} className="mt-4 first:mt-0">
      <p className="label mb-2">{name}</p>
      <div className="flex flex-wrap gap-2">
        {all.map((id) => (
          <button key={id} type="button" aria-pressed={value === id} onClick={() => set(id)} className="chip-filter">
            {d.names[id as keyof typeof d.names]}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <section className="card needs-js no-print mt-8 p-4" aria-labelledby="filters-demo">
      <h2 id="filters-demo" className="text-ds-title font-ds-display">
        {d.title}
      </h2>
      <p className="mt-2 max-w-3xl text-ds-body text-ds-fg-secondary">{d.lead}</p>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-3 self-start">
          {(["original", "noisy", "cleaned", "edges"] as const).map((name) => (
            <figure key={name}>
              <canvas
                ref={(el) => {
                  canvases.current[name] = el
                }}
                width={N}
                height={N}
                role="img"
                aria-label={d.pictures[name]}
                className="aspect-square w-full rounded-control bg-ds-sunken"
              />
              <figcaption className="mt-2 text-ds-ui text-ds-fg-secondary">{d.pictures[name]}</figcaption>
            </figure>
          ))}
        </div>
        <div className="min-w-0">
          {choices(d.noise, NOISES, noise, setNoise)}
          <Slider label={d.level} value={level} max={40} text={`${level}%`} onValue={setLevel} />
          {choices(d.filter, FILTERS, filter, setFilter)}
          {filter !== "none" && <Slider label={d.window} value={step} max={3} text={`${size}\u00a0×\u00a0${size}`} onValue={setStep} />}
          <p className="mt-4 text-ds-body" aria-live="polite">
            {close && d.verdict(close.noisy, close.cleaned, filter !== "none")}
          </p>
          <OwnPicture locale={locale} failed={failed} onFile={(f) => void load(async () => f)} />
        </div>
      </div>
    </section>
  )
}
