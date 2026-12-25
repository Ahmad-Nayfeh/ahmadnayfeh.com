"use client"

import { useEffect, useRef, type InputHTMLAttributes, type Ref } from "react"
import { Search, X } from "lucide-react"

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "type"> & {
  value: string
  onValue: (value: string) => void
  clearLabel: string
  inputRef?: Ref<HTMLInputElement>
}

/** The design system's search field: icon, text, and a clear button once there is text. */
export default function SearchField({ value, onValue, clearLabel, inputRef, ...input }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const report = useRef(onValue)
  // Typed before this code had arrived (a slow connection): the list below must hear of it.
  useEffect(() => {
    const typed = box.current?.querySelector("input")?.value
    if (typed) report.current(typed)
  }, [])
  return (
    <div ref={box} className="relative">
      <Search size={20} aria-hidden className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-ds-fg-tertiary" />
      <input {...input} ref={inputRef} type="search" enterKeyHint="search" dir="auto" className="field field-search" value={value} onChange={(e) => onValue(e.target.value)} />
      {value && (
        <button
          type="button"
          aria-label={clearLabel}
          title={clearLabel}
          onClick={() => {
            onValue("")
            box.current?.querySelector("input")?.focus()
          }}
          className="btn btn-icon in-field !absolute end-1 top-1/2 -translate-y-1/2"
        >
          <X size={20} aria-hidden />
        </button>
      )}
    </div>
  )
}
