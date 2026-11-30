
import pandas as pd


# 1. Predict car price
def predict_car_price(model, input_data):

    prediction = model.predict(input_data)

    return round(float(prediction[0]), 2)


# 2. Calculate estimated price range
def calculate_price_range(predicted_price, error_threshold):

    lower_price = max(0, predicted_price - error_threshold)

    upper_price = predicted_price + error_threshold

    return {
        "lower_price": round(lower_price, 2),
        "upper_price": round(upper_price, 2)
    }


# 3. Calculate wear index
def calculate_wear_index(km_driven, car_age):

    if car_age <= 0:
        return None

    average_km_per_year = km_driven / car_age

    wear_index = (average_km_per_year / 12000) * 100

    return round(float(wear_index), 2)


# 4. Calculate condition score
def calculate_condition_score(
    accident_history,
    service_history,
    insurance_status,
    wear_index
):

    if wear_index is None or pd.isna(wear_index):
        return None

    accident_scores = {
        "No": 100,
        "Minor": 60,
        "Major": 20
    }

    service_scores = {
        "Full": 100,
        "Partial": 60,
        "Unavailable": 30
    }

    insurance_scores = {
        "Comprehensive": 100,
        "Third_Party": 70,
        "Expired": 30
    }

    accident_score = accident_scores.get(accident_history, 0)
    service_score = service_scores.get(service_history, 0)
    insurance_score = insurance_scores.get(insurance_status, 0)

    wear_score = max(0, 100 - wear_index)

    condition_score = (
        accident_score * 0.35 +
        service_score * 0.25 +
        insurance_score * 0.15 +
        wear_score * 0.25
    )

    return round(float(condition_score), 2)


# 5. Analyze price fairness
def analyze_price_fairness(predicted_price, asking_price):

    if predicted_price <= 0:
        return None

    price_difference = asking_price - predicted_price

    difference_percentage = (
        price_difference / predicted_price
    ) * 100

    if difference_percentage < -5:
        status = "Below Estimated Price"

    elif difference_percentage <= 5:
        status = "Fair Price"

    else:
        status = "Above Estimated Price"

    return {
        "predicted_price": round(float(predicted_price), 2),
        "asking_price": round(float(asking_price), 2),
        "price_difference": round(float(price_difference), 2),
        "difference_percentage": round(float(difference_percentage), 2),
        "status": status
    }



# 7. Generate complete car insights

def generate_car_insights(
    model, input_data, asking_price, error_threshold, car_age
):
    # 1. Predict car price
    predicted_price = predict_car_price(model, input_data)

    # 2. Calculate estimated price range
    price_range = calculate_price_range(
        predicted_price, error_threshold
    )

    # 3. Calculate wear index
    wear_index = calculate_wear_index(
        km_driven=input_data["km_driven"].iloc[0],
        car_age=car_age
    )

    # 4. Calculate condition score
    condition_score = calculate_condition_score(
        accident_history=input_data["accident_history"].iloc[0],
        service_history=input_data["service_history"].iloc[0],
        insurance_status=input_data["insurance_status"].iloc[0],
        wear_index=wear_index
    )

    # 5. Analyze price fairness
    price_fairness = analyze_price_fairness(
        predicted_price, asking_price
    )

    return {
        "predicted_price": predicted_price,
        "price_range": price_range,
        "wear_index": wear_index,
        "condition_score": condition_score,
        "price_fairness": price_fairness
    }


