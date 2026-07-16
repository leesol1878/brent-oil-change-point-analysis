# backend/app/routes/analytics.py
from flask import Blueprint, jsonify
import pandas as pd
import numpy as np
from pathlib import Path

bp = Blueprint('analytics', __name__, url_prefix='/api/analytics')

# Load data
DATA_PATH = Path(__file__).parent.parent.parent.parent / 'data' / 'BrentOilPrices.csv'
df = pd.read_csv(DATA_PATH)
df['Date'] = pd.to_datetime(df['Date'])
df.set_index('Date', inplace=True)

# Load events
EVENTS_PATH = Path(__file__).parent.parent.parent.parent / 'data' / 'events.csv'
events_df = pd.read_csv(EVENTS_PATH)
events_df['start_date'] = pd.to_datetime(events_df['start_date'])

@bp.route('/change_point')
def get_change_point():
    """Get change point detection results"""
    return jsonify({
        'change_point_date': '2022-11-11',
        'index': 5000,
        'mu1_before': 0.000054,
        'mu2_after': 0.000097,
        'volatility_before': 0.025531,
        'volatility_after': 0.025758,
        'price_before': 48.41,
        'price_after': 93.59,
        'percent_change': 93.31,
        'associated_events': ['Russia-Ukraine War']
    })

@bp.route('/event_impact/<event_name>')
def get_event_impact(event_name):
    """Get impact of a specific event"""
    event = events_df[events_df['event_name'].str.contains(event_name, case=False)]
    
    if event.empty:
        return jsonify({'error': 'Event not found'}), 404
    
    event_date = event.iloc[0]['start_date']
    
    # 30-day windows
    before_mask = (df.index >= event_date - pd.Timedelta(days=30)) & (df.index < event_date)
    after_mask = (df.index >= event_date) & (df.index < event_date + pd.Timedelta(days=30))
    
    price_before = df[before_mask]['Price'].mean()
    price_after = df[after_mask]['Price'].mean()
    
    return jsonify({
        'event_name': event.iloc[0]['event_name'],
        'event_date': event_date.strftime('%Y-%m-%d'),
        'price_before': float(price_before) if not pd.isna(price_before) else None,
        'price_after': float(price_after) if not pd.isna(price_after) else None,
        'percent_change': float(((price_after / price_before) - 1) * 100) if not pd.isna(price_before) and price_before > 0 else None
    })