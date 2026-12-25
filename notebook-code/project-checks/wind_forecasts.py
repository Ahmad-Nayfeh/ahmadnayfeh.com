"""The test hours of WindPowerForecasting-LSTM-RF and what its trained LSTM forecast for them, for the project page.

    pip install numpy tensorflow
    python notebook-code/project-checks/wind_forecasts.py ../WindPowerForecasting-LSTM-RF \
        public/images/projects/wind-power-forecasting/test-hours.json

It stops when the saved model does not give the RMSE in the project's own results/metrics_lstm_direct.csv.
"""
import csv
import json
import sys

import numpy as np
from tensorflow import keras

root, target = sys.argv[1], sys.argv[2]
COLUMNS = ["LV ActivePower (kW)", "Wind Speed (m/s)", "Theoretical_Power_Curve (KWh)", "Wind Direction (°)"]
with open(f"{root}/data/processed_data_hourly.csv", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
data = np.array([[float(r[c]) for c in COLUMNS] for r in rows])

# The project's split (70% + 15% + 15%), its scaling by the training hours, and its 24 hours of input.
train, test = data[: int(len(data) * 0.7)], data[int(len(data) * 0.85):]
low, high = train.min(axis=0), train.max(axis=0)
scaled = (test - low) / (high - low)
windows = np.stack([scaled[i : i + 24] for i in range(len(test) - 24)])
model = keras.models.load_model(f"{root}/results/saved_models/best_lstm_direct_model.keras", compile=False)
forecast = model.predict(windows, verbose=0).ravel() * (high[0] - low[0]) + low[0]

rmse = float(np.sqrt(np.mean((forecast - test[24:, 0]) ** 2)))
with open(f"{root}/results/metrics_lstm_direct.csv", encoding="utf-8") as f:
    stated = next(float(r["RMSE"]) for r in csv.DictReader(f) if r["Set"] == "Test")
print(f"RMSE {rmse:.2f} kW, the project states {stated:.2f}")
assert abs(rmse - stated) < 0.05

with open(target, "w") as f:
    json.dump({"start": rows[len(data) - len(test)]["Date/Time"], "average": round(train[:, 0].mean()), "power": [round(v) for v in test[:, 0]], "lstm": [round(v) for v in forecast]}, f, separators=(",", ":"))
for h in (1, 2, 3, 6, 12, 24):
    last = np.sqrt(np.mean((test[24:, 0] - test[24 - h : -h, 0]) ** 2))
    print(f"{h:>2} hours ahead, same as now: {last:.1f} kW   average: {np.sqrt(np.mean((test[24:, 0] - train[:, 0].mean()) ** 2)):.1f}")
