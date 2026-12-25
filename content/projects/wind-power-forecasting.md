---
title: "Wind Power Forecasting"
slug: "wind-power-forecasting"
date: "2025-04-24"
coverImage: "/images/projects/wind-power-forecasting.webp"
tags: ["Deep Learning", "Time Series", "Energy"]
excerpt: "Forecasting a wind turbine's power output: a direct LSTM against a two-stage LSTM → Random Forest pipeline, and what both look like beside the simplest forecast."
category: "Lab"
githubLink: "https://github.com/Ahmad-Nayfeh/WindPowerForecasting-LSTM-RF"
featured: false
result: "Direct LSTM: RMSE 375 kW against 720 kW for two stages; 'same as last hour' gives 368 kW"
---

# Wind Power Forecasting

## Overview

Short-term wind power prediction for a single turbine, comparing two strategies: (1) a **direct LSTM** that predicts power output, and (2) an **indirect LSTM → Random Forest**, where the LSTM predicts the weather features and a Random Forest turns them into power. The pipeline covers preprocessing, training, evaluation and plots for both.

## Motivation

Accurate wind power forecasting is critical for grid stability and energy planning. Grid operators need to know how much power turbines will produce in the next hours. This project uses public turbine data to test whether splitting the problem in two (forecast the weather, then map weather to power) beats predicting power directly.

## Technical Approach

- **Dataset**: Hourly wind turbine data (`Active Power`, `Wind Speed`, `Wind Direction`, `Power Curve`)
- **Preprocessing**:
  - Resampling to hourly intervals
  - Handling missing values with forward/backward filling
  - Scaling with `MinMaxScaler`
- **Two Forecasting Pipelines**:
  - **Direct**: LSTM → Power
  - **Indirect**: LSTM → Features → Random Forest → Power
- **Modeling**:
  - LSTM: 2-layer Keras Sequential model with early stopping & learning curves
  - RF: 50-tree scikit-learn model using predicted LSTM features
- **Evaluation Metrics**: MAE, RMSE, R², IA, SDE, MAPE
- **Visualization**:
  - Actual vs. Predicted curves
  - Feature distributions and ACF/PACF
  - Correlation heatmaps and learning curves

## Pipeline

- One configurable pipeline runs both approaches end to end
- Metrics are computed after undoing the scaling, so they are in kW
- Models, plots and metrics are saved for each run
- Shared utilities for scaling, splitting and building input sequences

## Results & Findings

| Approach | MAE | RMSE | R² | IA | SDE | MAPE |
|----------|-----|------|-----|-----|------|------|
| **Direct LSTM** | 231.81 | 375.24 | 0.9261 | 0.9805 | 374.72 | 288.02 |
| **Indirect (LSTM → RF)** | 429.12 | 720.31 | 0.7278 | 0.9170 | 711.10 | 1017.82 |
| Same as the last hour | 198.2 | 367.9 | 0.9290 | | | |

MAE, RMSE and SDE are in kW; MAPE is in percent.

- **The direct LSTM beats the two-stage pipeline on every metric.** Its RMSE is about half.
- **It does not beat the simplest forecast.** "The next hour will be like this one" does slightly better on the same 1,290 test hours, with nothing to train (last row, added in December 2026; [script](https://github.com/Ahmad-Nayfeh/ahmadnayfeh.com/tree/main/notebook-code/project-checks)). One hour ahead, wind power changes little, so R² = 0.93 sounds better than it is. A model like this proves itself further ahead, at 6 or 24 hours, or with a weather forecast as input. There the simple rule is weak: on the same hours its RMSE grows to 928 kW at 6 hours and 1,665 kW at 24, worse than always saying the average (1,385 kW).
- **Errors compound in the two-stage pipeline.** The Random Forest was trained on real weather features but receives the LSTM's predicted ones, so the LSTM's errors pass straight into the power estimate.
- **MAPE is not a fair metric here.** A turbine often produces close to zero power, and dividing by near-zero values inflates the percentage error (288% even for the better model). MAE and RMSE are the numbers to trust.

### Output Examples: Learning Curves 

**Direct LSTM**

![Loss of the direct LSTM over 24 epochs: it falls fast, then stays flat; the lowest validation loss is 0.0101 at epoch 14](/images/projects/wind-power-forecasting/lstm_direct_learning_curves.webp)

**Indirect LSTM**

![Loss of the feature LSTM over 32 epochs: it falls fast, then stays flat; the lowest validation loss is 0.0070 at epoch 22](/images/projects/wind-power-forecasting/lstm_indirect_learning_curves.webp)

### Output Examples: Actual vs Predicted (Test Set)

**Direct LSTM**

![Hourly power from November 2018 to the end of December, measured and forecast by the direct LSTM: the two lines stay close](/images/projects/wind-power-forecasting/lstm_direct_actual_vs_predicted_test.webp)

**Indirect RF**

![The same hours forecast by the two-stage pipeline: it follows the rises and falls, but misses the height much more often](/images/projects/wind-power-forecasting/rf_indirect_actual_vs_predicted_test.webp)

## Next

Next steps worth trying: longer horizons measured against "same as the last hour", real weather forecasts as inputs instead of predicted ones, a metric that handles zero output (such as normalised MAE), and probabilistic forecasts that give a range instead of a single value.

