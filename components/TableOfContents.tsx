"use client"

/**
 * TableOfContents - sticky in-page navigation for long blog posts.
 *
 * Receives headings extracted server-side (title + slug-id pairs) and uses
 * IntersectionObserver to highlight whichever section is currently on screen.
 * On smaller screens ContentsMenu shows the same list, closed, above the text.
 */

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}

export default function TableOfContents({ headings, label }: { headings: TocHeading[]; label: string }) {
  const [activeId, setActiveId] = useState<string>("")

  useEffect(() => {
    if (headings.length === 0 || !("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) setActiveId(visible[0].target.id)
      },
      // Leave room for the sticky nav bar; trigger in the upper half of the viewport.
      { rootMargin: "-88px 0px -55% 0px", threshold: 0 },
    )
    headings.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [headings])

  if (headings.length < 2) return null

  return (
    <nav aria-label={label} className="sticky top-24">
      <p className="label">{label}</p>
      <ul className="mt-2">
        {headings.map(({ id, text, level }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={activeId === id ? "location" : undefined}
              className={cn("block py-1 text-ds-ui transition-colors duration-fast hover:text-ds-fg", level === 3 && "ps-4", activeId === id ? "font-medium text-ds-fg" : "text-ds-fg-tertiary")}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
