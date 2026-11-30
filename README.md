# 🚗 AutoPrice AI – Used Car Price Prediction

**AutoPrice AI** is an AI-powered web application that predicts the estimated market price of used cars using machine learning.

The application analyzes vehicle specifications, usage patterns, ownership details, and vehicle history to provide an estimated price along with additional vehicle insights.

## ✨ Features

- **Used Car Price Prediction:** Predicts estimated car prices using an XGBoost regression model.
- **Estimated Price Range:** Provides a lower and upper estimated market price.
- **Wear Index:** Evaluates vehicle usage based on kilometres driven and car age.
- **Condition Score:** Provides an overall assessment of vehicle condition.
- **Price Fairness Analysis:** Compares the asking price with the estimated market value.
- **Responsive Web Interface:** Interactive interface designed for desktop and mobile devices.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Machine Learning | XGBoost, Scikit-learn |
| Data Processing | Pandas, NumPy |
| Backend | FastAPI |
| Frontend | HTML, CSS, JavaScript |
| Model Serialization | Pickle |
| Server | Uvicorn |

## 🤖 Machine Learning Model

The project uses an **XGBoost Regressor** integrated into a Scikit-learn preprocessing pipeline.

The pipeline includes:

- Numerical feature preprocessing
- Categorical feature preprocessing
- Missing value imputation
- Feature scaling using StandardScaler
- Target transformation using `log1p`
- Inverse target transformation using `expm1`

The trained model is serialized as a `.pkl` file and loaded by the FastAPI backend to generate predictions.

## 📊 Dataset

The project uses a synthetic used-car dataset containing **60,000 records**.

The model uses 17 input features:

**Vehicle Information**
- Brand
- Model
- Fuel Type
- Transmission
- Body Type
- Engine Capacity
- Mileage
- Seats
- Color

**Usage and Ownership**
- Kilometres Driven
- Owner Type
- Seller Type
- Car Age

**Vehicle History and Location**
- City Tier
- Insurance Status
- Service History
- Accident History

## 📁 Project Structure

```text
AutoPrice-AI/
│
├── fronted/
│   ├── images/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── models/
│   ├── evaluation_X_test.csv
│   ├── evaluation_y_test.csv
│   ├── shap_background.csv
│   └── used_car_price_prediction_project.pkl
│
├── .gitignore
├── main.py
├── custom_function.py
├── test_custom_functions.py
├── requirements.txt
├── README.md
├── used_car_price_prediction.ipynb
└── used_car_price_prediction_market_realistic.csv
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/samshadansari07/AutoPrice-AI.git
cd AutoPrice-AI
```

### 2. Create a Virtual Environment

```bash
python -m venv used_car_env
```

Activate the environment on Windows:

```powershell
used_car_env\Scripts\activate
```

### 3. Install Dependencies

```bash
python -m pip install -r requirements.txt
```

### 4. Run the FastAPI Backend

```bash
python -m uvicorn main:app --reload
```

The backend will run at:

```text
http://127.0.0.1:8000
```

### 5. Access API Documentation

Open the following URL in your browser:

```text
http://127.0.0.1:8000/docs
```

### 6. Open the Frontend

Open `fronted/index.html` using your local frontend development setup.

Make sure the frontend API configuration points to the running FastAPI backend.

## 🔌 API

**Prediction Endpoint**

```http
POST /predict
```

The endpoint accepts vehicle information and returns:

- Predicted car price
- Estimated price range
- Wear index
- Condition score
- Price fairness status
- Price difference

## 🎯 Project Objective

The objective of AutoPrice AI is to demonstrate the practical application of machine learning in the used-car market.

It combines a machine learning prediction pipeline with a FastAPI backend and an interactive frontend to provide useful vehicle valuation insights.

## 👨‍💻 Author

**Samshad Ansari**

Computer Science Engineer | Aspiring Data Scientist

---

⭐ If you find this project interesting, consider giving it a star!