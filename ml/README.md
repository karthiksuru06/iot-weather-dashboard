# Machine Learning Pipeline

## Random Forest Regressor for Temperature Prediction

This module contains the complete ML pipeline for training a Random Forest model to predict temperature based on IoT sensor data.

### Quick Start

```bash
# Install dependencies
pip install -r requirements.txt

# Run the training pipeline
python train_model.py
```

### Pipeline Steps

1. **Data Loading** - Fetches data from ThingSpeak API
2. **Exploratory Data Analysis** - Generates correlation matrix and time series plots
3. **Feature Preparation** - Extracts Humidity, Gas Value, LDR as features
4. **Model Training** - Trains Random Forest with 100 estimators
5. **Evaluation** - Calculates MAE, RMSE, R² metrics
6. **Visualization** - Creates Actual vs Predicted plots
7. **Model Export** - Saves trained model for production use

### Output Files

```
ml/
├── data/
│   └── sensor_data.csv          # Downloaded sensor data
├── models/
│   └── random_forest_model.joblib  # Trained model
└── results/
    ├── actual_vs_predicted.png  # Prediction accuracy plot
    ├── correlation_matrix.png   # Feature correlations
    ├── feature_importance.png   # RF feature importance
    ├── prediction_comparison.png # Line comparison chart
    ├── time_series.png          # Sensor data over time
    └── model_metrics.txt        # Evaluation report
```

### Model Configuration

```python
RandomForestRegressor(
    n_estimators=100,
    max_depth=10,
    min_samples_split=5,
    min_samples_leaf=2,
    random_state=42,
    n_jobs=-1
)
```

### Features Used

| Feature | Description | Unit |
|---------|-------------|------|
| Humidity | Relative humidity from DHT11 | % |
| Gas Value | Air quality from MQ sensor | - |
| LDR Value | Light intensity | - |

### Target Variable

| Variable | Description | Unit |
|----------|-------------|------|
| Temperature | Ambient temperature from DHT11 | °C |

### Why Random Forest?

1. **Non-linear Relationships**: Captures complex sensor interactions
2. **Noise Tolerance**: Robust to IoT sensor measurement noise
3. **No Scaling Required**: Works with raw sensor values
4. **Interpretability**: Provides feature importance rankings
5. **Ensemble Stability**: Multiple trees reduce variance

