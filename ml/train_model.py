"""
IoT Home Weather Monitoring System - Machine Learning Pipeline
Random Forest Regressor for Temperature Prediction

This script trains a Random Forest model to predict temperature based on:
- Humidity (%)
- MQ Gas Value
- LDR (Light) Value

Dataset: Collected from ESP32 sensors via ThingSpeak over multiple days
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import matplotlib.pyplot as plt
import seaborn as sns
import joblib
import requests
from datetime import datetime
import os

# Configuration
THINGSPEAK_CHANNEL_ID = '2812295'
THINGSPEAK_READ_API_KEY = 'BHN02K78NJF84JB8'
MODEL_PATH = 'models/random_forest_model.joblib'
RESULTS_PATH = 'results/'
DATA_PATH = 'data/'

# Create directories
os.makedirs('models', exist_ok=True)
os.makedirs('results', exist_ok=True)
os.makedirs('data', exist_ok=True)

def fetch_thingspeak_data(results=8000):
    """
    Fetch sensor data from ThingSpeak channel.
    Data collected over multiple days from ESP32 sensors.
    """
    print(f"📡 Fetching data from ThingSpeak Channel {THINGSPEAK_CHANNEL_ID}...")
    
    url = f"https://api.thingspeak.com/channels/{THINGSPEAK_CHANNEL_ID}/feeds.json"
    params = {
        'api_key': THINGSPEAK_READ_API_KEY,
        'results': results
    }
    
    try:
        response = requests.get(url, params=params)
        response.raise_for_status()
        data = response.json()
        
        feeds = data.get('feeds', [])
        print(f"✅ Retrieved {len(feeds)} data points")
        
        # Convert to DataFrame
        df = pd.DataFrame(feeds)
        
        if len(df) == 0:
            print("⚠️ No data retrieved from ThingSpeak")
            return None
            
        # Rename columns for clarity
        df = df.rename(columns={
            'field1': 'temperature',
            'field2': 'humidity', 
            'field3': 'gas_value',
            'field4': 'ldr_value'
        })
        
        # Convert data types
        df['created_at'] = pd.to_datetime(df['created_at'])
        df['entry_id'] = pd.to_numeric(df['entry_id'], errors='coerce')
        df['temperature'] = pd.to_numeric(df['temperature'], errors='coerce')
        df['humidity'] = pd.to_numeric(df['humidity'], errors='coerce')
        df['gas_value'] = pd.to_numeric(df['gas_value'], errors='coerce')
        df['ldr_value'] = pd.to_numeric(df['ldr_value'], errors='coerce')
        
        # Remove any rows with missing values
        df = df.dropna()
        
        return df
        
    except Exception as e:
        print(f"❌ Error fetching data: {e}")
        return None

def load_data_from_csv(filepath):
    """
    Load sensor data from CSV file.
    Expected format: created_at, entry_id, field1, field2, field3, field4
    """
    print(f"📂 Loading data from {filepath}...")
    
    df = pd.read_csv(filepath)
    
    # Handle both naming conventions
    if 'field1' in df.columns:
        df = df.rename(columns={
            'field1': 'temperature',
            'field2': 'humidity',
            'field3': 'gas_value', 
            'field4': 'ldr_value'
        })
    
    # Convert datetime
    df['created_at'] = pd.to_datetime(df['created_at'])
    
    # Convert to numeric
    for col in ['temperature', 'humidity', 'gas_value', 'ldr_value']:
        df[col] = pd.to_numeric(df[col], errors='coerce')
    
    df = df.dropna()
    print(f"✅ Loaded {len(df)} records")
    
    return df

def explore_data(df):
    """
    Perform exploratory data analysis and generate visualizations.
    """
    print("\n📊 Exploratory Data Analysis")
    print("=" * 50)
    
    print("\n📈 Dataset Summary:")
    print(f"   Total Records: {len(df)}")
    print(f"   Time Range: {df['created_at'].min()} to {df['created_at'].max()}")
    
    if len(df) > 1:
        duration = (df['created_at'].max() - df['created_at'].min())
        print(f"   Duration: {duration.days} days, {duration.seconds // 3600} hours")
    
    print("\n📉 Statistical Summary:")
    print(df[['temperature', 'humidity', 'gas_value', 'ldr_value']].describe())
    
    # Correlation matrix
    print("\n🔗 Correlation Matrix:")
    corr_matrix = df[['temperature', 'humidity', 'gas_value', 'ldr_value']].corr()
    print(corr_matrix)
    
    # Save correlation heatmap
    plt.figure(figsize=(10, 8))
    sns.heatmap(corr_matrix, annot=True, cmap='coolwarm', center=0,
                square=True, linewidths=0.5, fmt='.3f',
                annot_kws={"fontsize": 12})
    plt.title('Sensor Data Correlation Matrix', fontsize=16, fontweight='bold', pad=20)
    plt.tight_layout()
    plt.savefig(f'{RESULTS_PATH}correlation_matrix.png', dpi=150, bbox_inches='tight')
    plt.close()
    print(f"   💾 Saved: {RESULTS_PATH}correlation_matrix.png")
    
    # Time series plot
    fig, axes = plt.subplots(2, 2, figsize=(16, 10))
    
    axes[0, 0].plot(df['created_at'], df['temperature'], color='#ef4444', linewidth=1, alpha=0.8)
    axes[0, 0].fill_between(df['created_at'], df['temperature'], alpha=0.3, color='#ef4444')
    axes[0, 0].set_title('Temperature (°C)', fontweight='bold', fontsize=12)
    axes[0, 0].set_xlabel('Time')
    axes[0, 0].grid(True, alpha=0.3)
    axes[0, 0].set_facecolor('#fef2f2')
    
    axes[0, 1].plot(df['created_at'], df['humidity'], color='#3b82f6', linewidth=1, alpha=0.8)
    axes[0, 1].fill_between(df['created_at'], df['humidity'], alpha=0.3, color='#3b82f6')
    axes[0, 1].set_title('Humidity (%)', fontweight='bold', fontsize=12)
    axes[0, 1].set_xlabel('Time')
    axes[0, 1].grid(True, alpha=0.3)
    axes[0, 1].set_facecolor('#eff6ff')
    
    axes[1, 0].plot(df['created_at'], df['gas_value'], color='#8b5cf6', linewidth=1, alpha=0.8)
    axes[1, 0].fill_between(df['created_at'], df['gas_value'], alpha=0.3, color='#8b5cf6')
    axes[1, 0].set_title('MQ Gas Value', fontweight='bold', fontsize=12)
    axes[1, 0].set_xlabel('Time')
    axes[1, 0].grid(True, alpha=0.3)
    axes[1, 0].set_facecolor('#faf5ff')
    
    axes[1, 1].plot(df['created_at'], df['ldr_value'], color='#f59e0b', linewidth=1, alpha=0.8)
    axes[1, 1].fill_between(df['created_at'], df['ldr_value'], alpha=0.3, color='#f59e0b')
    axes[1, 1].set_title('LDR Value', fontweight='bold', fontsize=12)
    axes[1, 1].set_xlabel('Time')
    axes[1, 1].grid(True, alpha=0.3)
    axes[1, 1].set_facecolor('#fffbeb')
    
    plt.suptitle('IoT Sensor Data Time Series', fontsize=18, fontweight='bold', y=1.02)
    plt.tight_layout()
    plt.savefig(f'{RESULTS_PATH}time_series.png', dpi=150, bbox_inches='tight')
    plt.close()
    print(f"   💾 Saved: {RESULTS_PATH}time_series.png")
    
    return corr_matrix

def prepare_features(df):
    """
    Prepare features for machine learning model.
    Features: Humidity, Gas Value, LDR Value
    Target: Temperature
    """
    print("\n🔧 Preparing Features...")
    
    # Feature columns
    feature_cols = ['humidity', 'gas_value', 'ldr_value']
    target_col = 'temperature'
    
    X = df[feature_cols].values
    y = df[target_col].values
    
    print(f"   Features shape: {X.shape}")
    print(f"   Target shape: {y.shape}")
    
    return X, y, feature_cols

def train_random_forest(X, y, feature_cols):
    """
    Train Random Forest Regressor model.
    
    Why Random Forest?
    1. Handles non-linear relationships between sensors and temperature
    2. Robust to noise in sensor data (common in IoT applications)
    3. Provides feature importance for interpretability
    4. No need for feature scaling
    5. Handles multicollinearity well
    """
    print("\n🌲 Training Random Forest Regressor...")
    print("=" * 50)
    
    # Split data (80% train, 20% test)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    
    print(f"   Training samples: {len(X_train)}")
    print(f"   Testing samples: {len(X_test)}")
    
    # Initialize and train model
    model = RandomForestRegressor(
        n_estimators=100,
        max_depth=10,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42,
        n_jobs=-1
    )
    
    print("\n   🔄 Training model...")
    model.fit(X_train, y_train)
    print("   ✅ Model trained successfully!")
    
    # Make predictions
    y_train_pred = model.predict(X_train)
    y_test_pred = model.predict(X_test)
    
    # Calculate metrics
    print("\n📏 Model Evaluation Metrics:")
    print("-" * 40)
    
    # Training metrics
    train_mae = mean_absolute_error(y_train, y_train_pred)
    train_rmse = np.sqrt(mean_squared_error(y_train, y_train_pred))
    train_r2 = r2_score(y_train, y_train_pred)
    
    print(f"\n   Training Set:")
    print(f"      MAE:  {train_mae:.4f} °C")
    print(f"      RMSE: {train_rmse:.4f} °C")
    print(f"      R²:   {train_r2:.4f}")
    
    # Test metrics
    test_mae = mean_absolute_error(y_test, y_test_pred)
    test_rmse = np.sqrt(mean_squared_error(y_test, y_test_pred))
    test_r2 = r2_score(y_test, y_test_pred)
    
    print(f"\n   Test Set:")
    print(f"      MAE:  {test_mae:.4f} °C")
    print(f"      RMSE: {test_rmse:.4f} °C")
    print(f"      R²:   {test_r2:.4f}")
    
    # Feature importance
    print("\n🎯 Feature Importance:")
    importance = dict(zip(feature_cols, model.feature_importances_))
    for feat, imp in sorted(importance.items(), key=lambda x: x[1], reverse=True):
        print(f"      {feat}: {imp:.4f} ({imp*100:.1f}%)")
    
    return model, X_test, y_test, y_test_pred, {
        'train_mae': train_mae,
        'train_rmse': train_rmse,
        'train_r2': train_r2,
        'test_mae': test_mae,
        'test_rmse': test_rmse,
        'test_r2': test_r2,
        'feature_importance': importance
    }

def visualize_results(y_test, y_pred, metrics, feature_cols, model):
    """
    Generate visualization plots for model results.
    """
    print("\n📊 Generating Visualizations...")
    
    # 1. Actual vs Predicted scatter plot
    fig, axes = plt.subplots(1, 2, figsize=(16, 6))
    
    # Scatter plot
    scatter = axes[0].scatter(y_test, y_pred, alpha=0.6, c=y_test, cmap='RdYlBu_r', 
                              edgecolors='white', linewidth=0.5, s=50)
    axes[0].plot([y_test.min(), y_test.max()], [y_test.min(), y_test.max()], 
                 'r--', linewidth=2, label='Perfect Prediction')
    axes[0].set_xlabel('Actual Temperature (°C)', fontsize=12)
    axes[0].set_ylabel('Predicted Temperature (°C)', fontsize=12)
    axes[0].set_title('Actual vs Predicted Temperature', fontsize=14, fontweight='bold')
    axes[0].legend(fontsize=10)
    axes[0].grid(True, alpha=0.3)
    plt.colorbar(scatter, ax=axes[0], label='Temperature (°C)')
    
    # Add metrics text
    textstr = f'MAE: {metrics["test_mae"]:.3f}°C\nRMSE: {metrics["test_rmse"]:.3f}°C\nR²: {metrics["test_r2"]:.3f}'
    axes[0].text(0.05, 0.95, textstr, transform=axes[0].transAxes, fontsize=11,
                 verticalalignment='top', bbox=dict(boxstyle='round', facecolor='white', 
                                                     edgecolor='gray', alpha=0.9))
    
    # Residuals plot
    residuals = y_test - y_pred
    axes[1].scatter(y_pred, residuals, alpha=0.6, c=np.abs(residuals), cmap='Reds', 
                    edgecolors='white', linewidth=0.5, s=50)
    axes[1].axhline(y=0, color='green', linestyle='--', linewidth=2)
    axes[1].set_xlabel('Predicted Temperature (°C)', fontsize=12)
    axes[1].set_ylabel('Residuals (°C)', fontsize=12)
    axes[1].set_title('Residual Plot', fontsize=14, fontweight='bold')
    axes[1].grid(True, alpha=0.3)
    
    plt.tight_layout()
    plt.savefig(f'{RESULTS_PATH}actual_vs_predicted.png', dpi=150, bbox_inches='tight')
    plt.close()
    print(f"   💾 Saved: {RESULTS_PATH}actual_vs_predicted.png")
    
    # 2. Feature Importance bar chart
    plt.figure(figsize=(10, 6))
    importance = metrics['feature_importance']
    features = list(importance.keys())
    values = list(importance.values())
    
    colors = ['#3b82f6', '#8b5cf6', '#f59e0b']
    bars = plt.barh(features, values, color=colors, edgecolor='white', linewidth=2)
    plt.xlabel('Importance', fontsize=12)
    plt.title('Random Forest Feature Importance', fontsize=14, fontweight='bold')
    plt.xlim(0, max(values) * 1.15)
    
    for bar, val in zip(bars, values):
        plt.text(val + 0.01, bar.get_y() + bar.get_height()/2, 
                f'{val:.3f} ({val*100:.1f}%)', va='center', fontsize=11, fontweight='bold')
    
    plt.tight_layout()
    plt.savefig(f'{RESULTS_PATH}feature_importance.png', dpi=150, bbox_inches='tight')
    plt.close()
    print(f"   💾 Saved: {RESULTS_PATH}feature_importance.png")
    
    # 3. Prediction comparison line plot
    plt.figure(figsize=(16, 6))
    n_samples = min(100, len(y_test))
    indices = range(n_samples)
    
    plt.plot(indices, y_test[:n_samples], 'b-', label='Actual', linewidth=2, alpha=0.8, marker='o', markersize=4)
    plt.plot(indices, y_pred[:n_samples], 'r--', label='Predicted', linewidth=2, alpha=0.8, marker='s', markersize=4)
    plt.fill_between(indices, y_test[:n_samples], y_pred[:n_samples], alpha=0.2, color='purple')
    
    plt.xlabel('Sample Index', fontsize=12)
    plt.ylabel('Temperature (°C)', fontsize=12)
    plt.title(f'Temperature: Actual vs Predicted (First {n_samples} Test Samples)', fontsize=14, fontweight='bold')
    plt.legend(fontsize=11, loc='upper right')
    plt.grid(True, alpha=0.3)
    plt.tight_layout()
    plt.savefig(f'{RESULTS_PATH}prediction_comparison.png', dpi=150, bbox_inches='tight')
    plt.close()
    print(f"   💾 Saved: {RESULTS_PATH}prediction_comparison.png")

def save_model(model, feature_cols, metrics):
    """
    Save trained model and metadata.
    """
    print("\n💾 Saving Model...")
    
    model_data = {
        'model': model,
        'feature_columns': feature_cols,
        'metrics': metrics,
        'trained_at': datetime.now().isoformat()
    }
    
    joblib.dump(model_data, MODEL_PATH)
    print(f"   ✅ Model saved to: {MODEL_PATH}")
    
    # Save metrics to text file
    with open(f'{RESULTS_PATH}model_metrics.txt', 'w') as f:
        f.write("=" * 60 + "\n")
        f.write("Random Forest Regressor - Model Evaluation Report\n")
        f.write("=" * 60 + "\n\n")
        f.write("Task: Predict Temperature from Humidity, Gas, and Light sensors\n\n")
        f.write("Training Metrics:\n")
        f.write(f"  MAE:  {metrics['train_mae']:.4f} °C\n")
        f.write(f"  RMSE: {metrics['train_rmse']:.4f} °C\n")
        f.write(f"  R²:   {metrics['train_r2']:.4f}\n\n")
        f.write("Test Metrics:\n")
        f.write(f"  MAE:  {metrics['test_mae']:.4f} °C\n")
        f.write(f"  RMSE: {metrics['test_rmse']:.4f} °C\n")
        f.write(f"  R²:   {metrics['test_r2']:.4f}\n\n")
        f.write("Feature Importance:\n")
        for feat, imp in metrics['feature_importance'].items():
            f.write(f"  {feat}: {imp:.4f} ({imp*100:.1f}%)\n")
        f.write("\n" + "=" * 60 + "\n")
        f.write("\nWhy Random Forest Regressor?\n")
        f.write("-" * 40 + "\n")
        f.write("1. Handles non-linear relationships between sensor variables\n")
        f.write("2. Robust to noise commonly present in IoT sensor data\n")
        f.write("3. Provides interpretable feature importance rankings\n")
        f.write("4. Does not require feature scaling or normalization\n")
        f.write("5. Resistant to overfitting with proper hyperparameters\n")
        f.write("6. Suitable for small to medium-sized sensor datasets\n")
    
    print(f"   ✅ Metrics saved to: {RESULTS_PATH}model_metrics.txt")

def main():
    """
    Main execution pipeline.
    """
    print("\n" + "=" * 60)
    print("🏠 IoT Home Weather Monitoring System")
    print("🌲 Random Forest Temperature Prediction Pipeline")
    print("=" * 60)
    
    # Step 1: Load Data
    df = fetch_thingspeak_data(results=8000)
    
    if df is None or len(df) < 10:
        print("⚠️ Insufficient data from ThingSpeak, checking for local CSV...")
        csv_path = f'{DATA_PATH}sensor_data.csv'
        if os.path.exists(csv_path):
            df = load_data_from_csv(csv_path)
        else:
            print("❌ No data available. Please ensure ThingSpeak connection or provide CSV file.")
            print(f"   Expected CSV location: {csv_path}")
            return
    
    # Save fetched data to CSV
    csv_output = f'{DATA_PATH}sensor_data.csv'
    df.to_csv(csv_output, index=False)
    print(f"   💾 Data saved to: {csv_output}")
    
    # Step 2: Explore Data
    explore_data(df)
    
    # Step 3: Prepare Features
    X, y, feature_cols = prepare_features(df)
    
    # Step 4: Train Model
    model, X_test, y_test, y_pred, metrics = train_random_forest(X, y, feature_cols)
    
    # Step 5: Visualize Results
    visualize_results(y_test, y_pred, metrics, feature_cols, model)
    
    # Step 6: Save Model
    save_model(model, feature_cols, metrics)
    
    print("\n" + "=" * 60)
    print("✅ Pipeline completed successfully!")
    print("=" * 60)
    print(f"\n📁 Output files:")
    print(f"   • Model: {MODEL_PATH}")
    print(f"   • Data: {csv_output}")
    print(f"   • Plots: {RESULTS_PATH}*.png")
    print(f"   • Report: {RESULTS_PATH}model_metrics.txt")

if __name__ == "__main__":
    main()
