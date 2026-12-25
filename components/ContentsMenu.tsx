import { ChevronDown } from "lucide-react"
import type { TocHeading } from "@/components/TableOfContents"

/** The contents of a long piece on phones and tablets: a closed list above the text. Wide screens have TableOfContents. */
export default function ContentsMenu({ headings, label }: { headings: TocHeading[]; label: string }) {
  if (headings.length < 4) return null
  return (
    <details className="card no-print group mb-8 lg:hidden">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-card px-4 text-ds-body font-semibold [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown size={20} aria-hidden className="shrink-0 text-ds-fg-tertiary transition-transform duration-base group-open:rotate-180" />
      </summary>
      <ul className="px-4 pb-4">
        {headings.map(({ id, text, level }) => (
          <li key={id} className={level === 3 ? "ps-4" : undefined}>
            <a href={`#${id}`} className="flex min-h-12 items-center py-1 text-ds-ui text-ds-fg-secondary hover:text-ds-fg">
              {text}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}
