# backend/app/routes/prices.py
from flask import Blueprint, jsonify, request
import pandas as pd
import numpy as np
from pathlib import Path

bp = Blueprint('prices', __name__, url_prefix='/api/prices')

# Load data once when the server starts
# Windows path handling
DATA_PATH = Path(__file__).parent.parent.parent.parent / 'data' / 'BrentOilPrices.csv'
df = pd.read_csv(DATA_PATH)
df['Date'] = pd.to_datetime(df['Date'])

@bp.route('/')
def get_prices():
    """Get historical price data"""
    start_date = request.args.get('start_date')
    end_date = request.args.get('end_date')
    
    filtered_df = df.copy()
    if start_date:
        filtered_df = filtered_df[filtered_df['Date'] >= start_date]
    if end_date:
        filtered_df = filtered_df[filtered_df['Date'] <= end_date]
    
    # Convert dates to string for JSON
    result = filtered_df.copy()
    result['Date'] = result['Date'].dt.strftime('%Y-%m-%d')
    
    return jsonify({
        'data': result.to_dict(orient='records'),
        'total': len(result)
    })

@bp.route('/summary')
def get_summary():
    """Get summary statistics"""
    summary = {
        'mean': float(df['Price'].mean()),
        'std': float(df['Price'].std()),
        'min': float(df['Price'].min()),
        'max': float(df['Price'].max()),
        'count': len(df),
        'date_range': {
            'start': df['Date'].min().strftime('%Y-%m-%d'),
            'end': df['Date'].max().strftime('%Y-%m-%d')
        }
    }
    return jsonify(summary)

@bp.route('/volatility')
def get_volatility():
    """Get volatility (rolling standard deviation)"""
    window = int(request.args.get('window', 30))
    
    df_copy = df.copy()
    df_copy['Log_Return'] = np.log(df_copy['Price'] / df_copy['Price'].shift(1))
    df_copy['Volatility'] = df_copy['Log_Return'].rolling(window=window).std()
    
    result = df_copy[['Date', 'Volatility']].dropna().copy()
    result['Date'] = result['Date'].dt.strftime('%Y-%m-%d')
    
    return jsonify({
        'data': result.to_dict(orient='records'),
        'window': window
    })