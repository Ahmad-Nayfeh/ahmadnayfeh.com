import type { Metadata } from "next"
import AccessibilityView from "@/components/views/AccessibilityView"
import { statement } from "@/content/accessibility"
import { pageMeta } from "@/lib/seo"

export const metadata: Metadata = pageMeta({ locale: "ar", path: "/accessibility/", title: statement.ar.title, description: statement.ar.lead, og: "about" })

export default function Page() {
  return <AccessibilityView locale="ar" />
}
