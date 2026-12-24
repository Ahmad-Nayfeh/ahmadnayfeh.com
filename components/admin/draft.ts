import { emptyDraft, type Draft } from "@/lib/notebook-file"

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
