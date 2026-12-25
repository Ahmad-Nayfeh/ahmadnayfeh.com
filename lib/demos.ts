/** The projects with something to try on their own page (D-011). The pieces are chosen in components/views/ProjectView.tsx. */
export const demoSlugs = ["ai-bearing-diagnosis", "digital-image-processing-lib", "wind-power-forecasting", "frequency-decomposition-explorer"] as const
export type DemoSlug = (typeof demoSlugs)[number]

export const hasDemo = (slug: string): slug is DemoSlug => (demoSlugs as readonly string[]).includes(slug)
