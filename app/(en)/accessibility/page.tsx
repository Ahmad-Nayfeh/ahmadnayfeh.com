import type { Metadata } from "next"
import AccessibilityView from "@/components/views/AccessibilityView"
import { statement } from "@/content/accessibility"
import { pageMeta } from "@/lib/seo"

export const metadata: Metadata = pageMeta({ locale: "en", path: "/accessibility/", title: statement.en.title, description: statement.en.lead, og: "about" })

export default function Page() {
  return <AccessibilityView locale="en" />
}
