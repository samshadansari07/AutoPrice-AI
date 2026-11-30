
from pathlib import Path
import pickle
import pandas as pd

from datetime import datetime
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from custom_function import generate_car_insights
from fastapi.middleware.cors import CORSMiddleware


# Project directory
BASE_DIR = Path(__file__).resolve().parent

# Model and SHAP background paths
MODEL_PATH = BASE_DIR / "models" / "used_car_price_prediction_project.pkl"

MODEL_FEATURES = [
    "brand",
    "model",
    "car_age",
    "fuel_type",
    "transmission",
    "owner_type",
    "body_type",
    "engine_cc",
    "mileage_kmpl",
    "km_driven",
    "seats",
    "seller_type",
    "city_tier",
    "insurance_status",
    "service_history",
    "accident_history",
    "color"
]


# Load trained ML model
with open(MODEL_PATH, "rb") as file:
    model = pickle.load(file)




# Initialize FastAPI
app = FastAPI(
    title="Used Car Price Prediction API",
    description="Predict used car prices and analyze price fairness.",
    version="1.0.0"
)

# Enable CORS

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "http://10.48.239.140:5500"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Used Car Price Prediction API is running!"
    }



CURRENT_YEAR = datetime.now().year


class CarInput(BaseModel):

    # Car identification
    brand: str
    model: str

    # Manufacturing details
    manufacture_year: int = Field(gt=1900, le=CURRENT_YEAR)
    sale_year: int = Field(
        ge=CURRENT_YEAR,
        le=CURRENT_YEAR + 10
    )

    # Car specifications
    fuel_type: str
    transmission: str
    owner_type: str
    body_type: str
    engine_cc: float = Field(gt=0)
    mileage_kmpl: float = Field(gt=0)
    km_driven: float = Field(ge=0)
    seats: int = Field(gt=0)

    # Seller and location details
    seller_type: str
    city_tier: str

    # Car condition
    insurance_status: str
    service_history: str
    accident_history: str
    color: str

    # Asking price
    asking_price: float = Field(gt=0)


@app.post("/predict")
def predict_car_price_api(car: CarInput):

    try:
        # Convert input into dictionary
        car_data = car.model_dump()

        # Extract asking price
        asking_price = car_data.pop("asking_price")

        # Calculate car age
        car_age = (
            car_data["sale_year"] -
            car_data["manufacture_year"]
        )

        if car_age < 0:
            raise HTTPException(
                status_code=400,
                detail="Selling year cannot be before manufacture year."
            )

        # Remove year columns
        car_data.pop("manufacture_year")
        car_data.pop("sale_year")

        # Add calculated car age
        car_data["car_age"] = car_age

        # Create DataFrame
        input_data = pd.DataFrame([car_data])

        # Arrange features according to model
        input_data = input_data[MODEL_FEATURES]

        # Generate car insights
        result = generate_car_insights(
            model=model,
            input_data=input_data,
            asking_price=asking_price,
            error_threshold=62680.82,
            car_age=car_age
        )

        return result

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
