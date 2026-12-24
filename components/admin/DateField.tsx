"use client"

import { useEffect, useRef, useState } from "react"
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react"
import { addDays, addMonths, arabic, isDay, today, weekday, weeks } from "@/lib/calendar"

const LONG = { day: "numeric", month: "long", year: "numeric" } as const
/** How far each key moves. Left and right are what the eye sees: the next day is on the left. */
const KEYS: Record<string, (day: string) => string> = {
  ArrowLeft: (d) => addDays(d, 1),
  ArrowRight: (d) => addDays(d, -1),
  ArrowDown: (d) => addDays(d, 7),
  ArrowUp: (d) => addDays(d, -7),
  Home: (d) => addDays(d, -weekday(d)),
  End: (d) => addDays(d, 6 - weekday(d)),
  PageDown: (d) => addMonths(d, 1),
  PageUp: (d) => addMonths(d, -1),
}

/** The design system's calendar (part 30) in place of the browser's own. Choosing a day applies it at once. */
export default function DateField({ id, label, value, onValue }: { id: string; label: string; value: string; onValue: (day: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  /** The day the keyboard is on; its month is the one shown. */
  const [day, setDay] = useState(value)
  /** Only the keyboard moves the focus into the days; the month buttons keep it. */
  const follow = useRef(false)

  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  useEffect(() => {
    if (open && follow.current) dialog.current?.querySelector<HTMLElement>(`[data-day="${day}"]`)?.focus()
  }, [open, day])

  const choose = (d: string) => {
    onValue(d)
    dialog.current?.close()
  }
  const turn = (months: number) => {
    follow.current = false
    setDay(addMonths(day, months))
  }
  const now = today()

  return (
    <>
      <span id={`${id}-label`} className="mb-2 block text-ds-label">
        {label}
      </span>
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-labelledby={`${id}-label ${id}`}
        onClick={() => {
          follow.current = true
          setDay(isDay(value) ? value : now)
          setOpen(true)
        }}
        className="field flex items-center justify-between gap-3 text-start"
      >
        {isDay(value) ? arabic(value, LONG) : "اختيار يوم"}
        <Calendar size={20} aria-hidden className="text-ds-fg-secondary" />
      </button>
      {open && (
        <dialog
          ref={dialog}
          aria-labelledby={`${id}-month`}
          onClose={() => {
            setOpen(false)
            document.getElementById(id)?.focus()
          }}
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          className="on-raised m-auto w-[calc(100%-2*var(--ds-space-4))] max-w-[calc(7*var(--ds-size-control-md)+2*var(--ds-space-3))] md:max-w-[calc(7*var(--ds-size-control-sm)+2*var(--ds-space-3))] rounded-sheet bg-ds-raised p-0 text-ds-fg shadow-ds-overlay backdrop:bg-ds-scrim"
        >
          <div className="p-3">
            <div className="flex items-center justify-between gap-2 ps-3">
              <h2 id={`${id}-month`} aria-live="polite" className="text-ds-label font-semibold">
                {arabic(day, { month: "long", year: "numeric" })}
              </h2>
              <div className="flex gap-2">
                <button type="button" aria-label="الشهر السابق" onClick={() => turn(-1)} className="btn btn-icon">
                  <ChevronRight size={20} aria-hidden />
                </button>
                <button type="button" aria-label="الشهر التالي" onClick={() => turn(1)} className="btn btn-icon">
                  <ChevronLeft size={20} aria-hidden />
                </button>
              </div>
            </div>
            <table
              role="grid"
              aria-labelledby={`${id}-month`}
              onKeyDown={(e) => {
                const move = KEYS[e.key]
                if (!move) return
                e.preventDefault()
                follow.current = true
                setDay(move(day))
              }}
              className="mt-2 w-full table-fixed border-collapse"
            >
              <thead>
                <tr>
                  {/* 4 January 2026 was a Sunday. */}
                  {Array.from({ length: 7 }, (_, i) => addDays("2026-01-04", i)).map((d) => (
                    <th key={d} scope="col" abbr={arabic(d, { weekday: "long" })} className="pb-2 text-ds-caption font-normal text-ds-fg-tertiary">
                      {arabic(d, { weekday: "narrow" })}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weeks(day).map((week, i) => (
                  <tr key={i}>
                    {week.map((d, j) =>
                      d ? (
                        <td key={d} role="gridcell" aria-selected={d === value} className="p-0">
                          <button
                            type="button"
                            data-day={d}
                            tabIndex={d === day ? 0 : -1}
                            aria-label={arabic(d, LONG)}
                            aria-current={d === now ? "date" : undefined}
                            onClick={() => choose(d)}
                            className={`grid h-12 w-full place-items-center rounded-control text-ds-ui tabular-nums transition-colors duration-base md:h-10 ${
                              d === value ? "bg-ds-accent text-ds-on-accent" : `hover:bg-ds-sunken active:bg-ds-pressed ${d === now ? "ring-1 ring-inset ring-ds-line" : ""}`
                            }`}
                          >
                            {Number(d.slice(8))}
                          </button>
                        </td>
                      ) : (
                        <td key={j} role="gridcell" className="p-0" />
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-2 flex justify-between gap-2">
              <button type="button" onClick={() => choose(now)} className="btn btn-text">
                اليوم
              </button>
              <button type="button" onClick={() => dialog.current?.close()} className="btn btn-text">
                إلغاء
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}
