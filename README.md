# 🚗 AutoPrice AI – Used Car Price Prediction & Price Fairness Analysis

<p align="center">

  **An End-to-End Machine Learning Application for Used Car Price Prediction**

  Predict used car prices, analyze price fairness, and make smarter buying and selling decisions.

</p>

<p align="center">

  ![Python](https://img.shields.io/badge/Python-3.x-blue?logo=python)
  ![Machine Learning](https://img.shields.io/badge/Machine%20Learning-XGBoost-orange)
  ![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi)
  ![JavaScript](https://img.shields.io/badge/Frontend-JavaScript-yellow?logo=javascript)
  ![Render](https://img.shields.io/badge/Deployment-Render-purple?logo=render)
  ![Status](https://img.shields.io/badge/Status-Live-success)

</p>

---

## 🌐 Live Application

**Try AutoPrice AI:**

| Component | Live Link |
|---|---|
| Frontend Application | [AutoPrice AI](https://autoprice-ai-frontend.onrender.com/) |
| Backend API | [FastAPI Backend](https://autoprice-ai-backend.onrender.com/) |
| API Documentation | [Swagger UI](https://autoprice-ai-backend.onrender.com/docs) |

The frontend and backend are independently deployed on Render and communicate through REST API requests.

---

## 📌 Project Overview

Buying or selling a used car can be challenging because determining its fair market value depends on several factors, including brand, model, manufacturing year, mileage, kilometres driven, fuel type, ownership history, and vehicle condition.

**AutoPrice AI** is an end-to-end Machine Learning application designed to solve this problem.

The application uses a trained XGBoost regression model to estimate used car prices based on vehicle specifications.

Beyond price prediction, it analyzes price fairness by comparing the seller's asking price with the model's estimated price.

The application helps users understand whether a car is potentially overpriced, fairly priced, or underpriced.

---

## 🎯 Problem Statement

Used car buyers and sellers often struggle to determine an appropriate vehicle price.

Traditional pricing decisions may rely on subjective judgment, incomplete market information, or inconsistent comparisons.

This project aims to develop a Machine Learning-based solution that:

- Predicts used car prices using vehicle specifications.
- Identifies important factors influencing vehicle valuation.
- Compares asking prices against estimated prices.
- Provides additional vehicle condition and price fairness insights.
- Makes predictions accessible through a user-friendly web application.

---

## ✨ Key Features

### 1. Used Car Price Prediction
- Predicts estimated used car prices using a trained XGBoost model.
- Considers multiple vehicle specifications and condition-related features.

### 2. Price Fairness Analysis
- Compares the asking price with the predicted price.
- Identifies whether the asking price is above, below, or within the estimated fair-price threshold.

### 3. Vehicle Condition Insights
- Generates additional insights using vehicle age, mileage, and condition-related information.
- Provides wear and condition indicators.

### 4. Price Difference Analysis
- Calculates the difference between the asking price and estimated vehicle value.
- Helps users evaluate pricing decisions.

### 5. Interactive Web Interface
- Dynamic vehicle input form.
- Brand-dependent model selection.
- Multiple categorical dropdowns.
- Responsive frontend interface.
- Displays prediction results and vehicle insights.

### 6. REST API Integration
- FastAPI-powered prediction endpoint.
- Input validation using Pydantic.
- JSON-based communication between frontend and backend.
- Interactive Swagger API documentation.

### 7. Cloud Deployment
- Frontend deployed as a Render Static Site.
- Backend deployed as a Render Web Service.
- Publicly accessible application.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Machine Learning | XGBoost |
| Data Processing | Pandas, NumPy |
| Machine Learning Libraries | Scikit-learn |
| Model Serialization | Pickle |
| Backend Framework | FastAPI |
| Data Validation | Pydantic |
| Frontend | HTML, CSS, JavaScript |
| API Testing | Swagger UI |
| Version Control | Git, GitHub |
| Deployment | Render |

---

## 🏗️ System Architecture

The application follows a client-server architecture.

```mermaid
flowchart TD
    A[User] --> B[Frontend Application]
    B --> C[HTML / CSS / JavaScript]
    C --> D[Vehicle Input Form]
    D --> E[REST API Request]
    E --> F[FastAPI Backend]
    F --> G[Pydantic Validation]
    G --> H[Feature Engineering]
    H --> I[Trained XGBoost Model]
    I --> J[Predicted Car Price]
    J --> K[Car Insights Generation]
    K --> L[Price Fairness Analysis]
    L --> M[JSON Response]
    M --> B
    B --> N[Display Prediction Results]
```

### Application Workflow

1. User enters vehicle specifications through the frontend.
2. JavaScript collects the form data and sends a JSON request.
3. FastAPI receives and validates the request.
4. Backend calculates the vehicle's age.
5. Input data is transformed into the model's expected feature structure.
6. The trained XGBoost model generates the predicted price.
7. Additional vehicle insights and price fairness analysis are generated.
8. Backend returns the results as a JSON response.
9. Frontend displays the prediction and analysis to the user.

---

## 🧠 Machine Learning Workflow

The project uses a trained XGBoost regression model for used car price prediction.

### Model Input Features

The model uses the following 17 features:

| Feature | Description |
|---|---|
| brand | Vehicle manufacturer |
| model | Vehicle model |
| car_age | Age of the vehicle |
| fuel_type | Petrol, Diesel, CNG, Electric |
| transmission | Manual or Automatic |
| owner_type | Ownership history |
| body_type | SUV, Sedan, Hatchback, MUV |
| engine_cc | Engine capacity |
| mileage_kmpl | Fuel efficiency |
| km_driven | Total kilometres driven |
| seats | Number of seats |
| seller_type | Dealer or Individual |
| city_tier | City classification |
| insurance_status | Insurance condition |
| service_history | Maintenance history |
| accident_history | Accident record |
| color | Vehicle color |

### Feature Engineering

The backend calculates vehicle age dynamically:

```python
car_age = sale_year - manufacture_year
```

The original manufacturing year and selling year are removed after calculating car age.

The resulting input DataFrame is arranged according to the model's expected feature order before prediction.

### Prediction Process

```text
Vehicle Input
     |
     v
Input Validation
     |
     v
Feature Engineering
     |
     v
DataFrame Preparation
     |
     v
XGBoost Model
     |
     v
Predicted Price
     |
     v
Car Insights Generation
     |
     v
Price Fairness Analysis
```

---

## 📊 Price Fairness Analysis

One of the important functionalities of AutoPrice AI is its price fairness analysis.

Instead of providing only an estimated vehicle price, the application also evaluates the seller's asking price.

The analysis compares:

- Predicted vehicle price
- Seller's asking price
- Difference between both prices
- Configured price fairness threshold

This helps users understand the relationship between the asking price and estimated vehicle value.

---

## ⚙️ Backend API Documentation

The backend is developed using FastAPI.

### Available Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| POST | `/predict` | Used car price prediction |
| GET | `/docs` | Interactive Swagger documentation |

### Sample API Request

**POST** `/predict`

```json
{
  "brand": "Mahindra",
  "model": "Scorpio",
  "manufacture_year": 2007,
  "sale_year": 2026,
  "fuel_type": "Diesel",
  "transmission": "Automatic",
  "owner_type": "First",
  "body_type": "SUV",
  "engine_cc": 2184,
  "mileage_kmpl": 22.6,
  "km_driven": 74804,
  "seats": 7,
  "seller_type": "Dealer",
  "city_tier": "Tier_3",
  "insurance_status": "Comprehensive",
  "service_history": "Partial",
  "accident_history": "No",
  "color": "Blue",
  "asking_price": 480000
}
```

### API Testing


## 🧪 API Testing

The FastAPI backend was tested using Swagger UI with real vehicle specifications.

**Endpoint:** `POST /predict`

**Testing Environment:** FastAPI Swagger UI

### 1. API Request

The following JSON payload was submitted to the prediction endpoint.

![API Request](screenshots/api-request.png)

### 2. Successful API Response

The API successfully returned a `200 OK` response containing the predicted price and vehicle analysis.

![API Response](screenshots/api-response.png)

### 3. API Response Documentation

The API also provides structured response documentation, including successful responses and validation errors.

![API Response Schema](screenshots/api-response-schema.png)


## 📁 Project Structure

```text
AutoPrice-AI/
│
├── fronted/
│   ├── images/
│   │   ├── logo.gif
│   │   ├── front_wheel.png
│   │   └── rear_wheel.png
│   │
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── models/
│   └── used_car_price_prediction_project.pkl
│
├── screenshots/
│   ├── homepage.png
│   ├── prediction-form.png
│   ├── prediction-results.png
│   ├── api-documentation.png
│   └── api-testing.png
│
├── custom_function.py
├── main.py
├── requirements.txt
├── test_custom_functions.py
├── README.md
├── .gitignore
└── used_car_price_prediction.ipynb
```

### Important Files

| File | Purpose |
|---|---|
| `main.py` | FastAPI backend and prediction endpoint |
| `custom_function.py` | Generates vehicle insights and price fairness analysis |
| `models/` | Stores the serialized trained ML model |
| `fronted/index.html` | Frontend application structure |
| `fronted/style.css` | Frontend styling |
| `fronted/script.js` | Frontend logic and API integration |
| `requirements.txt` | Python dependencies |
| `test_custom_functions.py` | Tests for custom insight functions |
| `used_car_price_prediction.ipynb` | Machine Learning experimentation notebook |
| `screenshots/` | Application and API documentation screenshots |

---

## 🚀 Installation and Local Setup

Follow these steps to run AutoPrice AI locally.

### Step 1: Clone the Repository

```bash
git clone https://github.com/samshadansari07/AutoPrice-AI.git
```

```bash
cd AutoPrice-AI
```

### Step 2: Create a Virtual Environment

```bash
python -m venv used_car_env
```

### Step 3: Activate the Environment

For Windows:

```bash
used_car_env\Scripts\activate
```

### Step 4: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 5: Start the Backend

```bash
uvicorn main:app --reload
```

Backend will run at:

```text
http://127.0.0.1:8000
```

Swagger documentation:

```text
http://127.0.0.1:8000/docs
```

### Step 6: Start the Frontend

Open the `fronted/index.html` file using the VS Code Live Server extension.

Ensure that the FastAPI backend is running before testing predictions.

---

## ☁️ Cloud Deployment

The application is deployed using Render.

### Backend Deployment

**Service Type:** Web Service

Configuration:

```text
Runtime: Python 3

Build Command:
pip install -r requirements.txt

Start Command:
uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Frontend Deployment

**Service Type:** Static Site

Configuration:

```text
Root Directory:
fronted

Build Command:
Leave Blank

Publish Directory:
.
```

### Deployment Architecture

```text
             GitHub Repository
                     |
          -----------------------
          |                     |
          v                     v
    Render Web Service    Render Static Site
          |                     |
          v                     v
    FastAPI Backend       Frontend Application
          |                     |
          |<---- REST API ----->|
          |
          v
      XGBoost Model
```

Both services are independently deployed and publicly accessible.

---

## 📸 Application Screenshots

### 1. Application Homepage

The landing page introduces AutoPrice AI and provides navigation to the application features.

![AutoPrice AI Homepage](screenshots/homepage.png)

### 2. Vehicle Prediction Form

Users can enter vehicle specifications, ownership details, vehicle condition, and asking price.

![Vehicle Prediction Form](screenshots/prediction-form.png)

### 3. Prediction Results

Displays the estimated vehicle price, estimated price range, wear index, condition score, and price fairness analysis.

![Prediction Results](screenshots/prediction-results.png)

### 4. API Documentation

Interactive Swagger UI documentation for exploring and testing the backend API.

![Swagger API Documentation](screenshots/api-documentation.png)

### 5. API Testing

Screenshot of the API testing process.

![API Testing](screenshots/api-testing.png)

---

## 🔮 Future Improvements

Potential future enhancements include:

- Improve prediction accuracy through additional model experimentation.
- Integrate more real-world used car listings.
- Add model explainability using SHAP.
- Develop model performance monitoring.
- Add user authentication and prediction history.
- Improve mobile responsiveness.
- Implement automated model retraining.
- Add more detailed market price analysis.

---

## 👨‍💻 Author

**Samshad Ansari**

Computer Science Engineer | Aspiring Data Scientist

- GitHub: [samshadansari07](https://github.com/samshadansari07)
- Project Repository: [AutoPrice-AI](https://github.com/samshadansari07/AutoPrice-AI)
- Live Application: [AutoPrice AI](https://autoprice-ai-frontend.onrender.com/)

---

## ⭐ Support

If you find this project interesting or useful, consider giving the repository a ⭐ star!

---

**Disclaimer:** AutoPrice AI provides machine learning-based estimated vehicle prices. Actual market prices may vary depending on location, vehicle condition, demand, and other external factors.
