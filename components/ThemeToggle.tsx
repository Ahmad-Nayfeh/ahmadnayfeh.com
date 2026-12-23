"use client"

import { useEffect, useId, useState } from "react"
import { useTheme } from "next-themes"
import { Monitor, Moon, Sun } from "lucide-react"
import { dark, light } from "@/app/ds/tokens"
import { cn } from "@/lib/utils"
import { t, type Locale } from "@/i18n"

const choices = [
  { id: "system", Icon: Monitor },
  { id: "light", Icon: Sun },
  { id: "dark", Icon: Moon },
] as const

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

  return (
    <div role="radiogroup" aria-label={d.label} className={cn("segments", className)}>
      {choices.map(({ id, Icon }) => (
        <label key={id} title={compact ? d[id] : undefined} className={compact ? undefined : "flex-1"}>
          <input type="radio" name={name} value={id} checked={mounted && theme === id} onChange={() => setTheme(id)} className="sr-only" />
          <Icon size={16} aria-hidden />
          <span className={compact ? "sr-only" : undefined}>{d[id]}</span>
        </label>
      ))}
    </div>
  )
}
