import type { ComponentProps } from "react"
import { dirOf, type Locale } from "@/i18n"
import { cn } from "@/lib/utils"

/**
 * A line or paragraph in a language that may not be the page's. Its letters, punctuation and "…" keep their own
 * order, while it starts at the edge where the page's lines start (rules R-13 and T-10 of the design system).
 */
export default function Words({ as: Tag = "span", lang, className, ...rest }: ComponentProps<"p"> & { as?: "span" | "p" | "h3"; lang?: Locale }) {
  return <Tag lang={lang} dir={lang && dirOf(lang)} className={cn("words", className)} {...rest} />
}
