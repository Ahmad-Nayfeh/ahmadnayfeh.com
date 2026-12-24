"""The simplest forecast, "the next hour will be like this one", on the test hours of WindPowerForecasting-LSTM-RF.

    git clone https://github.com/Ahmad-Nayfeh/WindPowerForecasting-LSTM-RF && cd WindPowerForecasting-LSTM-RF
    pip install numpy
    python <this file> .
"""
import csv
import sys

import numpy as np

root = sys.argv[1] if len(sys.argv) > 1 else "."
with open(f"{root}/data/processed_data_hourly.csv", encoding="utf-8") as f:
    power = np.array([float(row["LV ActivePower (kW)"]) for row in csv.DictReader(f)])
# The project's split (70% + 15% + 15%); its first 24 test hours are only input for the LSTM.
test = power[int(len(power) * (0.7 + 0.15)):]
error = test[24:] - test[23:-1]
print(f"{len(error)} hours   MAE {np.abs(error).mean():.1f} kW   RMSE {np.sqrt((error**2).mean()):.1f} kW")
