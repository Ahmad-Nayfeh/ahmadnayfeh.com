import { emptyDraft, type Draft } from "@/lib/notebook-file"
import type { Editing } from "./ui"

/** An unfinished new entry is kept on this device, so closing the page by mistake does not lose it. */
export const DRAFT_NAME = "admin.draft"

export function loadDraft(): Draft {
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_NAME) ?? "null")
    // A draft kept before the "reading" kind was removed opens as an essay.
    if (saved && typeof saved === "object") return { ...emptyDraft(), ...saved, kind: saved.kind === "article" ? "article" : "essay", raw: false }
  } catch {
    /* nothing kept */
  }
  return emptyDraft()
}

/** The title or the first words of the unfinished entry; empty when there is none. */
export function keptDraft(): string {
  const { title, body } = loadDraft()
  return title.trim() || body.trim().replace(/\s+/g, " ").slice(0, 60)
}

/** Unsaved changes to a published entry, kept beside the version of the file they were made on. */
const editName = (path: string) => `admin.edit:${path}`
export const editPicturesName = (path: string) => `admin.edit.pictures:${path}`

/** The changes kept for this entry; null when there are none, or when the published text has changed since. */
export function loadEdit(editing: Editing): Draft | null {
  try {
    const saved = JSON.parse(localStorage.getItem(editName(editing.path)) ?? "null")
    if (saved?.sha === editing.sha && saved.draft && typeof saved.draft === "object") return { ...emptyDraft(), ...saved.draft }
  } catch {
    /* nothing kept */
  }
  return null
}

export function keepEdit(editing: Editing, draft: Draft) {
  try {
    localStorage.setItem(editName(editing.path), JSON.stringify({ sha: editing.sha, draft }))
  } catch {
    /* storage blocked or full */
  }
}

export function forgetEdit(path: string) {
  try {
    localStorage.removeItem(editName(path))
    localStorage.removeItem(editPicturesName(path))
  } catch {
    /* storage blocked */
  }
}
