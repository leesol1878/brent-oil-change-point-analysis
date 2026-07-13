# tests/conftest.py
import pytest
import pandas as pd
import numpy as np

@pytest.fixture
def sample_data():
    """Provide sample data for testing"""
    return pd.DataFrame({
        'Date': pd.date_range('2020-01-01', periods=100),
        'Price': np.random.normal(50, 5, 100)
    })

@pytest.fixture
def events_data():
    """Provide sample events for testing"""
    return pd.DataFrame({
        'event_name': ['Event 1', 'Event 2'],
        'start_date': pd.to_datetime(['2020-01-15', '2020-02-15']),
        'description': ['Description 1', 'Description 2'],
        'event_type': ['Type 1', 'Type 2']
    })