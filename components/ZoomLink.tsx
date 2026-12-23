import type { ReactNode } from "react"

/** A picture that opens large when pressed (components/Zoom.tsx). Without JavaScript it opens the file. */
export default function ZoomLink({ src, children }: { src?: unknown; children: ReactNode }) {
  if (typeof src !== "string" || !src.startsWith("/")) return <>{children}</>
  return (
    <a href={src} data-zoom className="block cursor-zoom-in rounded-control">
      {children}
    </a>
  )
}
