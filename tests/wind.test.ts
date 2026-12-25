import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { INPUT, forecast, miss, type TestHours } from "../lib/wind.ts"

const data: TestHours = JSON.parse(readFileSync("public/images/projects/wind-power-forecasting/test-hours.json", "utf8"))

test("the page gives the project's own numbers", () => {
  assert.equal(data.lstm.length, 1290)
  assert.equal(data.power.length, 1290 + INPUT)
  const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.2, `${a} is not ${b}`)
  near(miss(data, "lstm", 1), 375.24) // results/metrics_lstm_direct.csv
  near(miss(data, "same", 1), 367.9) // notebook-code/project-checks/wind_last_hour.py
  near(miss(data, "same", 6), 928.3)
  near(miss(data, "same", 24), 1665.3)
  near(miss(data, "average", 1), 1384.9)
})

test("a forecast knows only what was known when it was made", () => {
  assert.equal(forecast(data, "same", 6)[0], data.power[INPUT - 6])
  assert.equal(forecast(data, "same", 24)[0], data.power[0])
})
