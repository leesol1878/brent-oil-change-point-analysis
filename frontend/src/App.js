// src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

import PriceChart from './components/PriceChart';
import EventList from './components/EventList';
import MetricsCard from './components/MetricsCard';
import DateRangePicker from './components/DateRangePicker';

function App() {
  const [prices, setPrices] = useState([]);
  const [events, setEvents] = useState([]);
  const [metrics, setMetrics] = useState({});
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    start: '1987-05-20',
    end: '2022-11-14'
  });

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const pricesRes = await axios.get(`${API_URL}/prices`, {
          params: {
            start_date: dateRange.start,
            end_date: dateRange.end
          }
        });
        setPrices(pricesRes.data.data);

        const eventsRes = await axios.get(`${API_URL}/events`);
        setEvents(eventsRes.data.data);

        const metricsRes = await axios.get(`${API_URL}/prices/summary`);
        setMetrics(metricsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dateRange]);

  if (loading) {
    return <div className="loading">Loading oil price data...</div>;
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>🛢️ Brent Oil Price Analysis Dashboard</h1>
        <p>Change Point Detection on Time Series Data</p>
      </header>

      <main className="app-main">
        <section className="controls-section">
          <DateRangePicker 
            dateRange={dateRange}
            setDateRange={setDateRange}
          />
        </section>

        <section className="metrics-section">
          <MetricsCard 
            title="Average Price" 
            value={`$${metrics.mean?.toFixed(2) || 'N/A'}`}
            icon="📊"
          />
          <MetricsCard 
            title="Min Price" 
            value={`$${metrics.min?.toFixed(2) || 'N/A'}`}
            icon="⬇️"
          />
          <MetricsCard 
            title="Max Price" 
            value={`$${metrics.max?.toFixed(2) || 'N/A'}`}
            icon="⬆️"
          />
          <MetricsCard 
            title="Total Days" 
            value={metrics.count || 'N/A'}
            icon="📅"
          />
        </section>

        <section className="chart-section">
          <PriceChart prices={prices} events={events} />
        </section>

        <section className="events-section">
          <EventList events={events} />
        </section>
      </main>

      <footer className="app-footer">
        <p>© 2026 Birhan Energies | Data: Brent Oil Prices 1987-2022</p>
      </footer>
    </div>
  );
}

export default App;