
import pandas as pd
import pickle as pkl

from custom_function import generate_car_insights


# 1. Load trained ML model
with open(
    "models/used_car_price_prediction_project.pkl", "rb"
) as f:
    model = pkl.load(f)


# 2. Load SHAP background data
background_data = pd.read_csv(
    "models/shap_background.csv"
)


# 3. Load original dataset
df = pd.read_csv(
    "used_car_price_prediction_market_realistic.csv"
)


# 4. Select one valid car record
valid_rows = df[
    (df["manufacture_year"] < df["sale_year"]) &
    (df["km_driven"].notna()) &
    (df["accident_history"].notna()) &
    (df["service_history"].notna()) &
    (df["insurance_status"].notna()) &
    (df["selling_price"].notna())
]

car = valid_rows.iloc[[0]].copy()


# 5. Prepare input features
input_data = car.drop(
    columns=["index", "car_id", "selling_price"],
    errors="ignore"
)

input_data = input_data[background_data.columns]


# 6. Get actual selling price
actual_price = float(car["selling_price"].iloc[0])


# 7. Calculate car age
car_age = int(
    car["sale_year"].iloc[0] -
    car["manufacture_year"].iloc[0]
)


# 8. Generate complete insights
result = generate_car_insights(
    model=model,
    input_data=input_data,
    background_data=background_data,
    asking_price=actual_price,
    error_threshold=58500,
    car_age=car_age
)


# 9. Display results
print("\n========== SELECTED CAR ==========")
print(car.to_string(index=False))

print("\n========== CAR PRICE ANALYSIS ==========")

print("Actual Selling Price:", actual_price)
print("Predicted Price:", result["predicted_price"])
print("Price Range:", result["price_range"])
print("Wear Index:", result["wear_index"])
print("Condition Score:", result["condition_score"])
print("Price Fairness:", result["price_fairness"])

print("\n========== SHAP EXPLANATION ==========")

print(result["explanation"]["feature_contributions"].to_string(index=False))



import numpy as np
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)


# 1. Load 100 unseen test records
X_eval = pd.read_csv(
    "models/evaluation_X_test.csv"
)

y_eval = pd.read_csv(
    "models/evaluation_y_test.csv"
)["actual_price"]


# 2. Match feature order with SHAP background data
X_eval = X_eval[background_data.columns]


# 3. Predict prices
y_pred = model.predict(X_eval)


# 4. Calculate evaluation metrics
mae = mean_absolute_error(y_eval, y_pred)

rmse = np.sqrt(
    mean_squared_error(y_eval, y_pred)
)

r2 = r2_score(y_eval, y_pred)


# 5. Display evaluation results
print("\n========== MODEL EVALUATION ==========")

print("Total Test Records:", len(X_eval))

print("MAE:", round(mae, 2))

print("RMSE:", round(rmse, 2))

print("R2 Score:", round(r2, 4))


# 6. Compare actual vs predicted prices
comparison = pd.DataFrame({
    "Actual Price": y_eval.values,
    "Predicted Price": y_pred,
    "Absolute Error": np.abs(y_eval.values - y_pred)
})

print("\n========== PRICE COMPARISON ==========")

print(comparison.head(10).to_string(index=False))