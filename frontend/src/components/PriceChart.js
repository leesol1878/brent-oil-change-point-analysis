 
import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer
} from 'recharts';

const PriceChart = ({ prices, events }) => {
  const [highlightedEvent, setHighlightedEvent] = useState(null);

  const chartData = prices.map(item => ({
    date: new Date(item.Date).toLocaleDateString(),
    price: item.Price
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{label}</p>
          <p className="tooltip-price">
            Price: ${payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="price-chart-container">
      <h3>Oil Price Trends with Event Highlights</h3>
      <p className="chart-subtitle">
        Click events below to highlight on the chart
      </p>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 10 }}
            interval={Math.floor(chartData.length / 20)}
          />
          <YAxis 
            label={{ value: 'Price (USD/barrel)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          
          <Line
            type="monotone"
            dataKey="price"
            stroke="#2563eb"
            strokeWidth={1.5}
            dot={false}
            name="Brent Oil Price"
          />
          
          <ReferenceLine
            x={new Date('2022-11-11').toLocaleDateString()}
            stroke="#dc2626"
            strokeDasharray="5 5"
            label={{ value: 'Change Point', position: 'top', fill: '#dc2626', fontSize: 10 }}
          />

          {events.map((event, index) => {
            const eventDate = new Date(event.start_date).toLocaleDateString();
            const isHighlighted = highlightedEvent === index;
            return (
              <ReferenceLine
                key={index}
                x={eventDate}
                stroke={isHighlighted ? '#f59e0b' : '#9ca3af'}
                strokeDasharray={isHighlighted ? '3 3' : '1 1'}
                strokeWidth={isHighlighted ? 2 : 1}
                opacity={isHighlighted ? 1 : 0.3}
                label={{
                  value: isHighlighted ? event.event_name : '',
                  position: 'top',
                  fill: '#f59e0b',
                  fontSize: 10
                }}
              />
            );
          })}
        </LineChart>
      </ResponsiveContainer>

      <div className="event-buttons">
        {events.map((event, index) => (
          <button
            key={index}
            className={`event-btn ${highlightedEvent === index ? 'active' : ''}`}
            onClick={() => setHighlightedEvent(
              highlightedEvent === index ? null : index
            )}
          >
            {event.event_name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PriceChart;