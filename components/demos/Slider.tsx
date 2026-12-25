import type { CSSProperties } from "react"

/** A named slider from 0 to `max`, with its value in words beside the name. */
export default function Slider({ label, value, text, onValue, max = 100 }: { label: string; value: number; max?: number; text: string; onValue: (v: number) => void }) {
  return (
    <label className="mt-4 block">
      <span className="flex justify-between gap-4 text-ds-ui">
        <span>{label}</span>
        <span className="tabular-nums text-ds-fg-secondary">{text}</span>
      </span>
      <input type="range" min={0} max={max} value={value} aria-valuetext={text} onChange={(e) => onValue(Number(e.target.value))} className="slider" style={{ "--at": value / max } as CSSProperties} />
    </label>
  )
}
