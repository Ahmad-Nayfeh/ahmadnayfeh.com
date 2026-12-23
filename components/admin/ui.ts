/** Shared looks and types of the admin page. Sizes are chosen for a thumb on a phone. */

export const field = "field"
export const labelCls = "mb-2 block text-ds-label"
export const hint = "mt-2 text-ds-ui text-ds-fg-secondary"
export const smallBtn = "btn btn-secondary"
export const panel = "card p-4 md:p-6"
export const check = "h-6 w-6 shrink-0 accent-[var(--ds-accent-solid)]"
export const errorBox = "rounded-card bg-ds-danger-soft p-4 text-ds-body text-ds-danger-text"

/** The line shown after each save. */
export interface Status {
  tone: "ok" | "error"
  text: string
  /** A link that goes with the message, for example the saved entry. */
  link?: { href: string; label: string }
}

/** An app or a project the owner can hide. */
export interface AdminItem {
  slug: string
  name: string
  /** Shown first on the home page, always: it is not part of the home selection. */
  flagship?: boolean
}
