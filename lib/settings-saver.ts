/**
 * Saves what the owner switches in the admin panel: at once on the screen, a moment later on GitHub,
 * so that several quick taps, or a tap and its undo, are one change to the site.
 *
 * Every change is a step ("hide this"), never a whole form, and the steps are applied to the file as
 * it is on GitHub at that moment. So nothing another device changed is written over.
 */
import { SettingsConflict, type RemoteSettings } from "./github.ts"
import type { SiteSettings } from "./settings-shape.ts"

export type Step = (current: SiteSettings) => SiteSettings
export interface SaverState {
  /** What the panel shows: the file with every step applied, saved or not. */
  settings: SiteSettings
  phase: "idle" | "waiting" | "saving" | "saved" | "failed"
  error?: unknown
}

export function settingsSaver(first: RemoteSettings, save: (step: Step) => Promise<RemoteSettings>, onState: (s: SaverState) => void, wait = 2500) {
  let remote = first
  let steps: Step[] = []
  let timer: ReturnType<typeof setTimeout> | undefined
  let running: Promise<void> | null = null
  const all = (list: Step[]): Step => (s) => list.reduce((now, step) => step(now), s)
  const tell = (phase: SaverState["phase"], error?: unknown) => onState({ settings: all(steps)(remote.settings), phase, error })

  async function run() {
    while (steps.length) {
      const batch = steps
      tell("saving")
      try {
        for (let tries = 0; ; tries++) {
          try {
            remote = await save(all(batch))
            break
          } catch (e) {
            // Someone saved in the same second: read again and apply the same steps.
            if (!(e instanceof SettingsConflict) || tries === 2) throw e
          }
        }
        steps = steps.slice(batch.length)
      } catch (e) {
        // Show what the site really has, not what was wished for.
        if (e instanceof SettingsConflict) remote = e.fresh
        steps = []
        return tell("failed", e)
      }
    }
    tell("saved")
  }

  /** Saves now; also called when the page is being left. */
  function flush(): Promise<void> {
    clearTimeout(timer)
    timer = undefined
    return (running ??= run().finally(() => (running = null)))
  }

  return {
    change(step: Step) {
      steps = [...steps, step]
      clearTimeout(timer)
      if (running) return tell("saving")
      timer = setTimeout(() => void flush(), wait)
      tell("waiting")
    },
    flush,
    pending: () => steps.length > 0,
  }
}
