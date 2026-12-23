import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { dirOf, type Locale } from "@/i18n"

/** The opening of every page: where you are, the title, one short text, and the actions. */
export default function PageHeader({
  title,
  eyebrow,
  lead,
  children,
  size = "lg",
  contentLang,
}: {
  title: ReactNode
  eyebrow?: ReactNode
  lead?: ReactNode
  children?: ReactNode
  /** "md" for long titles (writings, projects). */
  size?: "lg" | "md"
  /** Set when the title is a writing that keeps its own language. */
  contentLang?: Locale
}) {
  const dir = contentLang ? dirOf(contentLang) : undefined
  return (
    <header className="wrap pb-12 pt-8 md:pb-16 md:pt-12">
      {eyebrow && <div className="mb-4 text-ds-ui text-ds-fg-secondary">{eyebrow}</div>}
      {/* A writing keeps its own direction, whatever the page's. */}
      <div lang={contentLang} dir={dir}>
        <h1 className={cn("text-balance font-ds-display", size === "lg" ? "text-display-lg" : "max-w-4xl text-display-md")}>{title}</h1>
        {lead && <div className="mt-4 max-w-3xl text-ds-heading font-normal text-ds-fg-secondary">{lead}</div>}
      </div>
      {children && <div className="mt-8">{children}</div>}
    </header>
  )
}
