import pytest
import pandas as pd
import numpy as np
import os

def test_data_exists():
    """Test that the data file exists"""
    assert os.path.exists('data/BrentOilPrices.csv'), "Data file not found"

def test_events_exists():
    """Test that the events file exists"""
    assert os.path.exists('data/events.csv'), "Events file not found"

def test_data_loaded():
    """Test that data loads correctly"""
    df = pd.read_csv('data/BrentOilPrices.csv')
    assert len(df) > 0, "Data is empty"
    assert 'Date' in df.columns, "Date column missing"
    assert 'Price' in df.columns, "Price column missing"

def test_events_loaded():
    """Test that events load correctly"""
    df = pd.read_csv('data/events.csv')
    assert len(df) >= 10, "Should have at least 10 events"
    assert 'event_name' in df.columns, "event_name column missing"
    assert 'start_date' in df.columns, "start_date column missing"

def test_price_range():
    """Test that prices are reasonable"""
    df = pd.read_csv('data/BrentOilPrices.csv')
    prices = df['Price'].values
    assert prices.min() > 0, "Prices should be positive"
    assert prices.max() < 200, "Prices should be reasonable (< $200)"

if __name__ == "__main__":
    pytest.main([__file__])