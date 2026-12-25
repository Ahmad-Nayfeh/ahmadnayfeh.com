"""Phone versions of the two "actual against predicted" charts of the wind project: the same test hours in three rows.

    pip install numpy pandas tensorflow scikit-learn==1.6.1 joblib matplotlib pillow   (the saved forest needs 1.6.1)
    python notebook-code/phone-figures/wind.py ../WindPowerForecasting-LSTM-RF

Uses the project's own saved models and stops when a forecast does not give the RMSE the project states.
"""
import csv
import io
import sys
from datetime import datetime, timedelta
from pathlib import Path

import joblib
import matplotlib
matplotlib.use("Agg")
import matplotlib.dates as mdates
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from PIL import Image
from tensorflow import keras

root = sys.argv[1]
OUT = Path(__file__).resolve().parents[2] / "public/images/projects/wind-power-forecasting"
POWER = "LV ActivePower (kW)"
FEATURES = ["Wind Speed (m/s)", "Theoretical_Power_Curve (KWh)", "Wind Direction (°)"]
data = pd.read_csv(f"{root}/data/processed_data_hourly.csv")
values = data[[POWER, *FEATURES]].to_numpy(float)
train, test = values[: int(len(values) * 0.7)], values[int(len(values) * 0.85):]
low, high = train.min(axis=0), train.max(axis=0)
windows = np.stack([((test - low) / (high - low))[i : i + 24] for i in range(len(test) - 24)])
actual = test[24:, 0]
start = datetime.fromisoformat(data["Date/Time"][len(values) - len(test) + 24])
hours = [start + timedelta(hours=i) for i in range(len(actual))]


def model(name):
    return keras.models.load_model(f"{root}/results/saved_models/{name}.keras", compile=False)


def chart(name, scaled, stated_file):
    forecast = np.ravel(scaled) * (high[0] - low[0]) + low[0]
    rmse = float(np.sqrt(np.mean((forecast - actual) ** 2)))
    with open(f"{root}/results/{stated_file}", encoding="utf-8") as f:
        stated = float([r for r in csv.DictReader(f) if r["Set"].startswith("Test")][-1]["RMSE"])
    print(f"{name}: RMSE {rmse:.2f} kW, the project states {stated:.2f}")
    assert abs(rmse - stated) < 0.05
    fig, axs = plt.subplots(3, 1, figsize=(4.4, 6.4), sharey=True)
    n = -(-len(actual) // 3)
    for k, ax in enumerate(axs):
        part = slice(k * n, (k + 1) * n)
        ax.plot(hours[part], actual[part] / 1000, color="tab:blue", lw=1.3, label="Actual")
        ax.plot(hours[part], forecast[part] / 1000, color="tab:orange", lw=1.3, ls="--", label="Predicted")
        ax.set_xlim(hours[part][0], hours[part][0] + timedelta(hours=n))
        ax.xaxis.set_major_locator(mdates.DayLocator(interval=4))
        ax.xaxis.set_major_formatter(mdates.DateFormatter("%-d %b"))
        ax.set_ylabel("power (MW)")
    fig.legend(*axs[0].get_legend_handles_labels(), loc="lower center", ncol=2, frameon=False)
    fig.tight_layout(rect=(0, 0.04, 1, 1))
    buf = io.BytesIO()
    fig.savefig(buf, dpi=150)
    Image.open(buf).convert("RGB").save(OUT / f"{name}-phone.webp", quality=88, method=6)


plt.rcParams.update({"font.size": 11, "axes.spines.top": False, "axes.spines.right": False})
chart("lstm_direct_actual_vs_predicted_test", model("best_lstm_direct_model").predict(windows, verbose=0), "metrics_lstm_direct.csv")
later = pd.DataFrame(model("lstm_feature_model").predict(windows, verbose=0), columns=FEATURES)
chart("rf_indirect_actual_vs_predicted_test", joblib.load(f"{root}/results/saved_models/rf_power_model.joblib").predict(later), "metrics_lstm_indirect.csv")
