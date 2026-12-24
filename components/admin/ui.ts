/** Shared looks and types of the admin panel. Sizes are chosen for a thumb on a phone. */
import type { LastPublish } from "@/lib/github"
import type { PostFile } from "@/lib/notebook-file"
import type { Step } from "@/lib/settings-saver"
import type { SiteSettings } from "@/lib/settings-shape"

export const field = "field"
export const labelCls = "mb-2 block text-ds-label"
export const hint = "mt-2 text-ds-ui text-ds-fg-secondary"
export const smallBtn = "btn btn-secondary"
export const errorBox = "rounded-card bg-ds-danger-soft p-4 text-ds-body text-ds-danger-text"
/** A row of a list inside a surface. */
export const row = "flex min-h-12 items-center gap-3 px-4 py-2 text-ds-body"
export const groupTitle = "mb-2 px-4 text-ds-label text-ds-fg-secondary"

/** The short message at the bottom of the screen. */
export interface Notice {
  text: string
  tone?: "error"
  undo?: () => void
  link?: { href: string; label: string }
}

/** An app or a project the owner can hide. */
export interface AdminItem {
  slug: string
  name: string
  /** Shown first on the home page, always: it is not part of the home selection. */
  flagship?: boolean
}

/** A notebook file as it is on GitHub now. */
export interface Entry {
  name: string
  path: string
  sha: string
  /** null when the file could not be understood. */
  post: PostFile | null
}

/** An entry opened for editing. */
export type Editing = Entry & { post: PostFile }

/** What every screen of the panel is given. */
export interface Panel {
  keyValue: string
  apps: AdminItem[]
  projects: AdminItem[]
  settings: SiteSettings
  /** Does it at once, says what was done, and offers to undo it. */
  change: (step: Step, undo: Step, text: string) => void
  notify: (n: Notice) => void
  entries: Entry[] | null
  entriesProblem: string
  reloadEntries: () => void
  publish: LastPublish | null
  /** Asks again how the last publish went. */
  refreshPublish: () => void
}

/** Puts a slug in a hidden list, or takes it out. */
export const setHidden =
  (list: keyof SiteSettings["hidden"], slug: string, hide: boolean): Step =>
  (s) => {
    const rest = s.hidden[list].filter((x) => x !== slug)
    return { ...s, hidden: { ...s.hidden, [list]: hide ? [...rest, slug] : rest } }
  }
