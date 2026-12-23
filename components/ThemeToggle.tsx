"use client"

import { type CSSProperties, useEffect, useId, useState } from "react"
import { flushSync } from "react-dom"
import { useTheme } from "next-themes"
import { Monitor, Moon, Sun } from "lucide-react"
import { dark, light, motion } from "@/app/ds/tokens"
import { cn } from "@/lib/utils"
import { t, type Locale } from "@/i18n"

const choices = [
  { id: "system", Icon: Monitor },
  { id: "light", Icon: Sun },
  { id: "dark", Icon: Moon },
] as const

/**
 * Changes the theme under a snapshot of the page and uncovers it with a circle from the pressed control.
 * Without view transitions, one short fade of the page. Arrow keys and clicks both end up here.
 */
function reveal(apply: () => void, control: Element) {
  const root = document.documentElement
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (still) return apply()
  if (typeof document.startViewTransition !== "function") {
    apply()
    document.body.animate([{ opacity: 0.6 }, { opacity: 1 }], { duration: motion.duration.base, easing: `cubic-bezier(${motion.easing.standard.join(",")})` })
    return
  }
  const box = control.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  root.style.setProperty("--vt-x", `${x}px`)
  root.style.setProperty("--vt-y", `${y}px`)
  root.style.setProperty("--vt-r", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`)
  root.classList.add("theme-reveal")
  const transition = document.startViewTransition(apply)
  running = transition
  // A quick second press replaces this one, and that one removes the class.
  const done = () => running === transition && root.classList.remove("theme-reveal")
  transition.finished.then(done, done)
}
let running: ViewTransition | undefined

/** System / light / dark. `compact` shows the icons only (the names stay for screen readers and as tooltips). */
export default function ThemeToggle({ locale, compact = false, className }: { locale: Locale; compact?: boolean; className?: string }) {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const name = useId()
  const d = t(locale).theme

  useEffect(() => setMounted(true), [])

  // The browser bar follows the chosen theme, not only the phone's setting.
  useEffect(() => {
    if (!resolvedTheme) return
    const color = (resolvedTheme === "dark" ? dark : light).bgCanvas
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute("content", color))
  }, [resolvedTheme])

  function choose(id: (typeof choices)[number]["id"], control: Element) {
    const next = id === "system" ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : id
    // Same look as now (for example from "system" to the theme it already shows): nothing to uncover.
    if (next === resolvedTheme) return setTheme(id)
    reveal(() => flushSync(() => setTheme(id)), control)
  }
  const at = mounted ? choices.findIndex((c) => c.id === theme) : -1

  return (
    <div role="radiogroup" aria-label={d.label} className={cn("segments", className)}>
      {at >= 0 && <span aria-hidden className="segments-thumb" style={{ "--at": at } as CSSProperties} />}
      {choices.map(({ id, Icon }) => (
        <label key={id} title={compact ? d[id] : undefined} className={compact ? "!px-2" : undefined}>
          <input type="radio" name={name} value={id} checked={mounted && theme === id} onChange={(e) => choose(id, e.currentTarget.parentElement ?? e.currentTarget)} className="sr-only" />
          <Icon size={20} aria-hidden className="relative" />
          <span className={compact ? "sr-only" : "relative"}>{d[id]}</span>
        </label>
      ))}
    </div>
  )
}
