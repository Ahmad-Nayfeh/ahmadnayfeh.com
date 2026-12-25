"use client"

import { useEffect, useMemo, useState } from "react"
import Slider from "@/components/demos/Slider"
import { INPUT, forecast, miss, type Forecast, type TestHours } from "@/lib/wind"
import { t, type Locale } from "@/i18n"

const FILE = "/images/projects/wind-power-forecasting/test-hours.json"
const WEEK = 168
const WEEKS = 7
/** The top of the drawing: a little over the turbine's 3,600 kW. */
const TOP = 3700
const KINDS: Forecast[] = ["same", "lstm", "average"]

const line = (values: number[]) => values.map((v, i) => `${i ? "L" : "M"}${i} ${(100 - (v / TOP) * 100).toFixed(1)}`).join("")

/** The project's question to try on the page: how far ahead does a forecast stay useful, and what must a model beat? */
export default function WindDemo({ locale }: { locale: Locale }) {
  const d = t(locale).windDemo
  const [data, setData] = useState<TestHours | null>(null)
  const [failed, setFailed] = useState(false)
  const [kind, setKind] = useState<Forecast>("same")
  const [ahead, setAhead] = useState(1)
  // The first weeks have long calm stretches that show nothing.
  const [week, setWeek] = useState(2)

  useEffect(() => {
    fetch(FILE)
      .then((a) => (a.ok ? a.json() : Promise.reject(new Error(String(a.status)))))
      .then(setData, () => setFailed(true))
  }, [])

  const shown = useMemo(() => {
    if (!data) return null
    const from = week * WEEK
    const cut = (all: number[]) => line(all.slice(from, from + WEEK))
    return { real: cut(data.power.slice(INPUT)), said: cut(forecast(data, kind, ahead)) }
  }, [data, kind, ahead, week])
  const misses = useMemo(() => data && { same: miss(data, "same", ahead), average: miss(data, "average", ahead), lstm: ahead === 1 ? miss(data, "lstm", 1) : null }, [data, ahead])

  const day = (n: number) => {
    const date = new Date(`${(data?.start ?? "2018-11-07 06:00:00").replace(" ", "T")}Z`)
    date.setUTCHours(date.getUTCHours() + INPUT + n * 24)
    return date.toLocaleDateString(locale === "ar" ? "ar-u-nu-latn-ca-gregory" : "en-GB", { day: "numeric", month: "long", timeZone: "UTC" })
  }
  const days = d.days(day(week * 7), day(week * 7 + 7))
  const kw = (v: number) => Math.round(v).toLocaleString("en")
  const widest = misses ? Math.max(misses.same, misses.average) : 1

  return (
    <section className="card needs-js no-print mt-8 p-4" aria-labelledby="wind-demo">
      <h2 id="wind-demo" className="text-ds-title font-ds-display">
        {d.title}
      </h2>
      <p className="mt-2 max-w-3xl text-ds-body text-ds-fg-secondary">{d.lead}</p>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <figure className="min-w-0 self-start">
          <svg viewBox={`0 0 ${WEEK - 1} 100`} preserveAspectRatio="none" role="img" aria-label={d.chart(d.names[kind], days)} className="h-48 w-full rounded-control bg-ds-sunken rtl:-scale-x-100">
            {shown && (
              <>
                <path d={shown.real} fill="none" stroke="currentColor" strokeWidth={2} vectorEffect="non-scaling-stroke" className="text-ds-fg-tertiary" />
                <path d={shown.said} fill="none" stroke="currentColor" strokeWidth={2} strokeDasharray="5 3" vectorEffect="non-scaling-stroke" className="text-ds-accent" />
              </>
            )}
          </svg>
          <figcaption className="mt-2 text-ds-ui text-ds-fg-secondary">
            <span className="flex flex-wrap gap-x-4 gap-y-1">
              {[
                { name: d.real, dash: undefined, colour: "text-ds-fg-tertiary" },
                { name: d.names[kind], dash: "5 3", colour: "text-ds-accent" },
              ].map((l) => (
                <span key={l.colour} className="inline-flex items-center gap-2">
                  <svg width="24" height="8" aria-hidden className={`shrink-0 ${l.colour}`}>
                    <path d="M0 4H24" stroke="currentColor" strokeWidth={2} strokeDasharray={l.dash} />
                  </svg>
                  {l.name}
                </span>
              ))}
            </span>
            <span className="mt-1 block">{d.scale}</span>
          </figcaption>
          <Slider label={d.week} value={week} max={WEEKS - 1} text={days} onValue={setWeek} />
        </figure>
        <div className="min-w-0">
          <div role="group" aria-label={d.forecasts} className="flex flex-wrap gap-2">
            {KINDS.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                onClick={() => {
                  setKind(k)
                  if (k === "lstm") setAhead(1)
                }}
                className="chip-filter"
              >
                {d.names[k]}
              </button>
            ))}
          </div>
          <Slider
            label={d.ahead}
            value={ahead - 1}
            max={23}
            text={d.hours(ahead)}
            onValue={(v) => {
              setAhead(v + 1)
              if (v > 0 && kind === "lstm") setKind("same")
            }}
          />
          <h3 className="mt-6 text-ds-ui font-semibold">{d.misses}</h3>
          <dl className="mt-2 grid grid-cols-1 gap-y-3 text-ds-ui">
            {KINDS.map((k) => {
              const value = misses?.[k]
              return (
                <div key={k} className="grid grid-cols-[1fr_auto] gap-x-4">
                    <dt className={kind === k ? "font-semibold" : "text-ds-fg-secondary"}>{d.names[k]}</dt>
                    <dd className="text-end tabular-nums">{value ? <bdi>{kw(value)}&nbsp;kW</bdi> : misses ? d.oneHour : ""}</dd>
                  <dd aria-hidden className="col-span-2 mt-1 h-2 rounded-full bg-ds-sunken">
                    <div className={`h-full rounded-full ${kind === k ? "bg-ds-accent" : "bg-ds-fg-tertiary"}`} style={{ width: `${((value ?? 0) / widest) * 100}%` }} />
                  </dd>
                </div>
              )
            })}
          </dl>
          <p className="mt-4 min-h-12 text-ds-body" aria-live="polite">
            {misses && (ahead === 1 ? d.verdict.near : misses.same < misses.average ? d.verdict.further : d.verdict.useless)}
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
