import test from "node:test"
import assert from "node:assert/strict"
import { SettingsConflict, type RemoteSettings } from "../lib/github.ts"
import { settingsSaver, type SaverState, type Step } from "../lib/settings-saver.ts"
import { parseSettings, type SiteSettings } from "../lib/settings-shape.ts"

const remote = (settings: SiteSettings): RemoteSettings => ({ sha: "s", raw: settings, settings })
const empty = () => remote(parseSettings({}))
const hide = (slug: string): Step => (s) => ({ ...s, hidden: { ...s.hidden, apps: [...s.hidden.apps, slug] } })
const show = (slug: string): Step => (s) => ({ ...s, hidden: { ...s.hidden, apps: s.hidden.apps.filter((x) => x !== slug) } })

test("quick taps are one save, applied to the file as it is on GitHub", async () => {
  let file = parseSettings({ hidden: { apps: ["elsewhere"] } })
  let saves = 0
  let last: SaverState | undefined
  const saver = settingsSaver(empty(), async (step) => (saves++, remote((file = step(file)))), (s) => (last = s), 5)
  saver.change(hide("a"))
  saver.change(hide("b"))
  saver.change(show("a"))
  assert.deepEqual(last?.settings.hidden.apps, ["b"])
  await new Promise((r) => setTimeout(r, 30))
  assert.equal(saves, 1)
  assert.deepEqual(file.hidden.apps, ["elsewhere", "b"])
  assert.equal(last?.phase, "saved")
  assert.equal(saver.pending(), false)
})

test("a change made while another is being saved is saved after it", async () => {
  let file = parseSettings({})
  const saver = settingsSaver(empty(), async (step) => {
    await new Promise((r) => setTimeout(r, 10))
    return remote((file = step(file)))
  }, () => {}, 1000)
  saver.change(hide("a"))
  const done = saver.flush()
  saver.change(hide("b"))
  await done
  assert.deepEqual(file.hidden.apps, ["a", "b"])
})

test("a clash is tried again; a failure shows what the site really has", async () => {
  const fresh = remote(parseSettings({ hidden: { apps: ["x"] } }))
  let calls = 0
  let last: SaverState | undefined
  const once = settingsSaver(empty(), async (step) => {
    if (++calls === 1) throw new SettingsConflict(fresh)
    return remote(step(fresh.settings))
  }, (s) => (last = s))
  once.change(hide("a"))
  await once.flush()
  assert.deepEqual(last?.settings.hidden.apps, ["x", "a"])

  const never = settingsSaver(empty(), async () => Promise.reject(new Error("offline")), (s) => (last = s))
  never.change(hide("a"))
  await never.flush()
  assert.equal(last?.phase, "failed")
  assert.deepEqual(last?.settings.hidden.apps, [])
})
