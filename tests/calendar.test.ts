import test from "node:test"
import assert from "node:assert/strict"
import { addDays, addMonths, isDay, today, weekday, weeks } from "../lib/calendar.ts"

test("days and months are counted across their edges", () => {
  assert.equal(addDays("2026-12-31", 1), "2027-01-01")
  assert.equal(addDays("2028-03-01", -1), "2028-02-29")
  assert.equal(addMonths("2027-01-31", 1), "2027-02-28")
  assert.equal(addMonths("2026-01-15", -1), "2025-12-15")
  assert.equal(weekday("2026-12-24"), 4)
})

test("today is the reader's day, not the day in London", () => {
  assert.equal(today(new Date(2026, 11, 24, 0, 30)), "2026-12-24")
  assert.equal(today(new Date(2026, 11, 24, 23, 30)), "2026-12-24")
})

test("a month is laid out from Sunday, with nothing of its neighbours", () => {
  const grid = weeks("2026-12-24")
  assert.deepEqual(grid[0], [null, null, "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05"])
  assert.equal(grid.flat().filter(Boolean).length, 31)
  assert.ok(grid.every((w) => w.length === 7))
  assert.equal(weeks("2026-02-10").length, 4)
})

test("only real days are days", () => {
  assert.ok(isDay("2028-02-29"))
  for (const bad of ["2027-02-29", "2026-13-01", "", "today"]) assert.ok(!isDay(bad))
})
