"use client"

import { useEffect, useMemo, useState } from "react"
import Slider from "@/components/demos/Slider"
import { CLASSES, WINDOW, classify, modelFrom, noise } from "@/lib/cnn"
import { t, type Locale } from "@/i18n"

const FILES = "/images/projects/ai-bearing-diagnosis"
/** The spread of the whole test set: "50% noise" is half of it, as in the project's own test. */
const SPREAD = 0.867
const TRIES = 25
/** The drawing: columns across, and the vibration at its upper and lower edge. */
const COLUMNS = 512
const EDGE = 8
const ORDER = ["normal", "ball", "inner", "outer"] as const
type Kind = (typeof ORDER)[number]

async function read(name: string) {
  const answer = await fetch(`${FILES}/${name}`)
  if (!answer.ok) throw new Error(String(answer.status))
  return answer.arrayBuffer()
}

async function load() {
  const [model, signals] = await Promise.all([read("model.bin"), read("signals.bin")])
  const all = new Int16Array(signals)
  return { model: modelFrom(model), signals: CLASSES.map((_, i) => Float32Array.from(all.subarray(i * WINDOW, (i + 1) * WINDOW), (v) => v / 2048)) }
}

/** One upright line per column, from the lowest to the highest sample in it. */
function outline(window: Float32Array) {
  const width = WINDOW / COLUMNS
  const y = (v: number) => (50 - (Math.max(-EDGE, Math.min(EDGE, v)) / EDGE) * 50).toFixed(1)
  return Array.from({ length: COLUMNS }, (_, c) => {
    const part = window.subarray(c * width, (c + 1) * width + 1)
    return `M${c} ${y(Math.min(...part))}V${y(Math.max(...part))}`
  }).join("")
}

/** The project's network on the page itself: which fault it hears, and how much noise it takes to mislead it. */
export default function BearingDemo({ locale }: { locale: Locale }) {
  const d = t(locale).bearingDemo
  const [ready, setReady] = useState<Awaited<ReturnType<typeof load>> | null>(null)
  const [failed, setFailed] = useState(false)
  const [kind, setKind] = useState<Kind>("ball")
  const [level, setLevel] = useState(0)
  const [right, setRight] = useState<number | null>(null)

  useEffect(() => {
    load().then(setReady, () => setFailed(true))
  }, [])

  const noisy = useMemo(() => {
    const clean = ready?.signals[CLASSES.indexOf(kind)]
    return clean && ((seed: number) => {
      const extra = noise(WINDOW, seed)
      return clean.map((v, i) => v + extra[i] * SPREAD * (level / 100))
    })
  }, [ready, kind, level])
  const shown = useMemo(() => {
    if (!ready || !noisy) return null
    const window = noisy(1)
    const shares = classify(ready.model, window)
    return { path: outline(window), shares, answer: CLASSES[shares.indexOf(Math.max(...shares))] }
  }, [ready, noisy])

  // The tries go one at a time, so that the slider stays free on a slow phone.
  useEffect(() => {
    setRight(null)
    if (!ready || !noisy || level === 0) return
    let good = 0
    let done = 0
    let timer = setTimeout(function next() {
      const shares = classify(ready.model, noisy(done + 2))
      if (CLASSES[shares.indexOf(Math.max(...shares))] === kind) good++
      if (++done === TRIES) setRight(good)
      else timer = setTimeout(next)
    }, 200)
    return () => clearTimeout(timer)
  }, [ready, noisy, kind, level])

  return (
    <section className="card needs-js no-print mt-8 p-4" aria-labelledby="bearing-demo">
      <h2 id="bearing-demo" className="text-ds-title font-ds-display">
        {d.title}
      </h2>
      <p className="mt-2 max-w-3xl text-ds-body text-ds-fg-secondary">{d.lead}</p>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <figure className="min-w-0 self-start">
          <svg viewBox={`0 0 ${COLUMNS} 100`} preserveAspectRatio="none" role="img" aria-label={d.signal(d.names[kind], level)} className="h-48 w-full rounded-control bg-ds-sunken text-ds-fg-secondary">
            {shown && <path d={shown.path} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />}
          </svg>
          <figcaption className="mt-2 text-ds-ui text-ds-fg-secondary">{d.scale}</figcaption>
        </figure>
        <div className="min-w-0">
          <div role="group" aria-label={d.bearings} className="flex flex-wrap gap-2">
            {ORDER.map((k) => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className="chip-filter">
                {d.names[k]}
              </button>
            ))}
          </div>
          <Slider label={d.noise} value={level} text={`${level}%`} onValue={setLevel} />
          <h3 className="mt-6 text-ds-ui font-semibold">{d.shares}</h3>
          <dl className="mt-2 grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2 text-ds-ui">
            {ORDER.map((k) => {
              const share = shown?.shares[CLASSES.indexOf(k)] ?? 0
              const best = shown?.answer === k
              return (
                <div key={k} className="contents">
                  <dt className={best ? "font-semibold" : "text-ds-fg-secondary"}>{d.names[k]}</dt>
                  <dd aria-hidden className="h-2 rounded-full bg-ds-sunken">
                    <div className={`h-full rounded-full ${best ? "bg-ds-accent" : "bg-ds-fg-tertiary"}`} style={{ width: `${share * 100}%` }} />
                  </dd>
                  <dd className="min-w-12 text-end tabular-nums">{shown ? `${Math.round(share * 100)}%` : ""}</dd>
                </div>
              )
            })}
          </dl>
          <p className="mt-4 min-h-12 text-ds-body" aria-live="polite">
            {shown && (
              <>
                {d.names[shown.answer]}: <strong className={shown.answer === kind ? "text-ds-success-text" : "text-ds-danger-text"}>{shown.answer === kind ? d.right : d.wrong}</strong>{" "}
                {right !== null && d.tries(right, TRIES)}
              </>
            )}
          </p>
          {failed && (
            <p role="alert" className="mt-3 text-ds-ui text-ds-danger-text">
              {d.failed}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
