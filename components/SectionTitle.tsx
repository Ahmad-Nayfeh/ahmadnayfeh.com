import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** The heading of a page section, with an optional link or count at the far end. */
export default function SectionTitle({ title, note, action, id, className }: { title: string; note?: string; action?: ReactNode; id?: string; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-8 gap-y-2 pb-6", className)}>
      <div>
        <h2 id={id} className="title-lg">
          {title}
        </h2>
        {note && <p className="mt-2 max-w-2xl text-ds-body text-ds-fg-secondary">{note}</p>}
      </div>
      {action}
    </div>
  )
}
