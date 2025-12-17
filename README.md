# IoT-Based Home Weather Monitoring System

## 🌐 Project Overview

A comprehensive IoT solution for home weather monitoring featuring real-time sensor data visualization, machine learning temperature prediction, and a modern React dashboard.

**IIIT Hyderabad – IoT Research Affiliate Program | Unit III Project**

## 🎯 Project Objectives

- ✅ Implement end-to-end IoT solution using ESP32 and multiple sensors
- ✅ Aggregate sensor data using ThingSpeak cloud platform
- ✅ Perform Machine Learning analysis on continuously collected data
- ✅ Build a professional real-time dashboard
- ✅ Deploy frontend and backend publicly

## 🏗️ System Architecture

```
┌─────────────────┐     ┌──────────────┐     ┌─────────────────┐
│   ESP32 MCU     │────▶│  ThingSpeak  │────▶│  Node.js API    │
│   + Sensors     │     │    Cloud     │     │   Backend       │
└─────────────────┘     └──────────────┘     └────────┬────────┘
                                                       │
                                                       ▼
                                             ┌─────────────────┐
                                             │  React.js       │
                                             │  Dashboard      │
                                             └─────────────────┘
```

## 🔌 IoT Layer

### Hardware Components
- **ESP32** - Microcontroller Unit
- **DHT11** - Temperature & Humidity Sensor
- **MQ Gas Sensor** - Air Quality Detection
- **LDR** - Light Intensity Sensor

### ThingSpeak Channel Fields
| Field | Sensor | Unit |
|-------|--------|------|
| field1 | Temperature | °C |
| field2 | Humidity | % |
| field3 | MQ Gas Value | - |
| field4 | LDR Value | - |

**Data Upload Interval:** Every 20 seconds

## 🧠 Machine Learning

### Model: Random Forest Regressor

**Task:** Predict Temperature based on other sensor readings

**Features:**
- Humidity (%)
- MQ Gas Value
- LDR Value

**Target:** Temperature (°C)

### Why Random Forest?
1. **Handles Non-linearity** - Captures complex relationships between sensors
2. **Robust to Noise** - Ideal for IoT sensor data with inherent noise
3. **No Feature Scaling Required** - Works directly with raw sensor values
4. **Feature Importance** - Provides interpretable results
5. **Resistant to Overfitting** - Ensemble approach reduces variance

### Evaluation Metrics
- **MAE (Mean Absolute Error)** - Average prediction error
- **RMSE (Root Mean Square Error)** - Penalizes larger errors
- **R² Score** - Coefficient of determination

## 📊 Dashboard Features

### Frontend (React + Vite)
- **KPI Cards** - Real-time display of all sensor values
- **Historical Charts** - Line graphs for Temperature, Humidity, Gas, Light
- **ML Prediction Chart** - Actual vs Predicted temperature comparison
- **Model Metrics** - Live MAE, RMSE, R² display
- **Dark/Light Theme** - User-configurable appearance
- **Responsive Design** - Works on all screen sizes

### Backend (Node.js + Express)
- RESTful API endpoints
- ThingSpeak data aggregation
- ML prediction serving
- CORS-enabled for frontend access

## 🚀 Deployment

### Live URLs
- **Frontend (Vercel):** https://iot-dashboard-psi-ten.vercel.app
- **Backend (Render):** https://iot-dashboard-backend-jqhj.onrender.com
- **ThingSpeak Channel:** https://thingspeak.com/channels/2812295

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| IoT Hardware | ESP32, DHT11, MQ Sensor, LDR |
| Cloud Platform | ThingSpeak |
| Backend | Node.js, Express |
| Frontend | React, Vite, Tailwind CSS |
| Charts | Chart.js, react-chartjs-2 |
| ML | Python, scikit-learn, Random Forest |
| Deployment | Vercel (Frontend), Render (Backend) |

## 📁 Project Structure

```
iot-dashboard/
├── src/                      # React frontend source
│   ├── components/           # UI components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── KPICard.jsx
│   │   ├── LineChart.jsx
│   │   ├── SensorChart.jsx
│   │   └── PredictionChart.jsx
│   ├── services/
│   │   └── api.js           # API client
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css            # Tailwind styles
├── backend/                  # Node.js backend
│   ├── server.js
│   ├── package.json
│   └── render.yaml
├── ml/                       # Machine Learning
│   ├── train_model.py
│   └── requirements.txt
├── vercel.json              # Vercel config
└── README.md
```

## 🏃 Running Locally

### Frontend
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Backend
```bash
cd backend

# Install dependencies
npm install

# Start server
npm run dev
```

### ML Pipeline
```bash
cd ml

# Install Python dependencies
pip install -r requirements.txt

# Train model
python train_model.py
```

## 📈 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/latest` | GET | Latest sensor readings |
| `/api/history?results=100` | GET | Historical data |
| `/api/predict` | GET | ML predictions |
| `/api/stats` | GET | Aggregated statistics |

## 📸 Screenshots

### Dashboard Overview
- Real-time KPI cards with live sensor values
- Historical data visualization
- ML prediction comparison chart

### ThingSpeak Graphs
- Temperature over time
- Humidity patterns
- Gas sensor readings
- Light intensity variations

## 👥 Team

IIIT Hyderabad – IoT Research Affiliate Program

---

**© 2024 IoT Weather Monitoring System**
