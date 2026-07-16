# backend/app/routes/events.py
from flask import Blueprint, jsonify
import pandas as pd
from pathlib import Path

bp = Blueprint('events', __name__, url_prefix='/api/events')

# Load events data
EVENTS_PATH = Path(__file__).parent.parent.parent.parent / 'data' / 'events.csv'
events_df = pd.read_csv(EVENTS_PATH)
events_df['start_date'] = pd.to_datetime(events_df['start_date'])

@bp.route('/')
def get_events():
    """Get all events"""
    result = events_df.copy()
    result['start_date'] = result['start_date'].dt.strftime('%Y-%m-%d')
    return jsonify({
        'data': result.to_dict(orient='records'),
        'total': len(result)
    })

@bp.route('/types')
def get_event_types():
    """Get event types with counts"""
    type_counts = events_df['event_type'].value_counts().to_dict()
    return jsonify(type_counts)