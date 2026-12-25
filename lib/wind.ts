/** The forecasts on the wind project's page. The hours come from notebook-code/project-checks/wind_forecasts.py. */

/** `power`: the test hours in kW; `lstm`: the trained model's forecast for each hour after the first 24; `average`: of the training hours. */
export interface TestHours {
  start: string
  average: number
  power: number[]
  lstm: number[]
}
export type Forecast = "same" | "average" | "lstm"

/** The first hours are only input for the LSTM, so every forecast is measured on what comes after them. */
export const INPUT = 24

/** What a forecast made `ahead` hours earlier says for each measured hour. The LSTM looks one hour ahead only. */
export function forecast(data: TestHours, kind: Forecast, ahead: number): number[] {
  if (kind === "lstm") return data.lstm
  return data.power.slice(INPUT).map((_, i) => (kind === "average" ? data.average : data.power[INPUT + i - ahead]))
}

/** The typical miss in kW (RMSE): large misses count more. */
export function miss(data: TestHours, kind: Forecast, ahead: number): number {
  const said = forecast(data, kind, ahead)
  return Math.sqrt(said.reduce((sum, v, i) => sum + (v - data.power[INPUT + i]) ** 2, 0) / said.length)
}
