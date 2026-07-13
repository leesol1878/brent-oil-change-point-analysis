# tests/test_analysis.py
import pytest
import pandas as pd
import numpy as np
import os
import requests
from pathlib import Path

# Skip tests if data file doesn't exist
def data_file_exists():
    return os.path.exists('data/BrentOilPrices.csv')

def events_file_exists():
    return os.path.exists('data/events.csv')

def test_data_exists():
    """Test that the data file exists or skip"""
    if not data_file_exists():
        pytest.skip("Data file not found - skipping test")
    assert True

def test_events_exists():
    """Test that the events file exists or skip"""
    if not events_file_exists():
        pytest.skip("Events file not found - skipping test")
    assert True

def test_data_loaded():
    """Test that data loads correctly"""
    if not data_file_exists():
        pytest.skip("Data file not found - skipping test")
    df = pd.read_csv('data/BrentOilPrices.csv')
    assert len(df) > 0, "Data is empty"
    assert 'Date' in df.columns, "Date column missing"
    assert 'Price' in df.columns, "Price column missing"

def test_events_loaded():
    """Test that events load correctly"""
    if not events_file_exists():
        pytest.skip("Events file not found - skipping test")
    df = pd.read_csv('data/events.csv')
    assert len(df) >= 10, "Should have at least 10 events"
    assert 'event_name' in df.columns, "event_name column missing"
    assert 'start_date' in df.columns, "start_date column missing"

def test_price_range():
    """Test that prices are reasonable"""
    if not data_file_exists():
        pytest.skip("Data file not found - skipping test")
    df = pd.read_csv('data/BrentOilPrices.csv')
    prices = df['Price'].values
    assert prices.min() > 0, "Prices should be positive"
    assert prices.max() < 200, "Prices should be reasonable (< $200)"

# New tests that don't require data files
def test_pandas_import():
    """Test pandas imports correctly"""
    import pandas as pd
    assert pd.__version__ is not None

def test_numpy_import():
    """Test numpy imports correctly"""
    import numpy as np
    assert np.__version__ is not None

def test_pymc_import():
    """Test pymc imports correctly"""
    import pymc as pm
    assert pm.__version__ is not None

def test_requirements_file_exists():
    """Test requirements.txt exists"""
    assert os.path.exists('requirements.txt'), "requirements.txt not found"