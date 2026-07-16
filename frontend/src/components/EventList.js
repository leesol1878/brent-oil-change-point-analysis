 
import React, { useState } from 'react';
import axios from 'axios';

const EventList = ({ events }) => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [impactData, setImpactData] = useState(null);
  const [loading, setLoading] = useState(false);

  const getEventColor = (type) => {
    const colors = {
      Conflict: '#dc2626',
      Economic: '#2563eb',
      Political: '#7c3aed',
      Sanctions: '#d97706',
      Supply: '#059669',
      'Demand Shock': '#9333ea',
      'Natural Disaster': '#d97706',
      Terrorism: '#dc2626'
    };
    return colors[type] || '#6b7280';
  };

  const handleEventClick = async (eventName) => {
    setSelectedEvent(eventName);
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:5000/api/analytics/event_impact/${encodeURIComponent(eventName)}`
      );
      setImpactData(response.data);
    } catch (error) {
      console.error('Error fetching impact data:', error);
      setImpactData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="event-list-container">
      <h3>📋 Major Events (1987-2022)</h3>
      
      <div className="event-grid">
        {events.map((event, index) => (
          <div
            key={index}
            className={`event-card ${selectedEvent === event.event_name ? 'selected' : ''}`}
            onClick={() => handleEventClick(event.event_name)}
            style={{
              borderLeft: `4px solid ${getEventColor(event.event_type)}`
            }}
          >
            <div className="event-header">
              <span className="event-name">{event.event_name}</span>
              <span className="event-type" style={{ backgroundColor: getEventColor(event.event_type) }}>
                {event.event_type}
              </span>
            </div>
            <div className="event-date">
              📅 {new Date(event.start_date).toLocaleDateString()}
            </div>
            <div className="event-description">
              {event.description}
            </div>
            
            {selectedEvent === event.event_name && (
              <div className="event-impact">
                {loading ? (
                  <p>Loading impact data...</p>
                ) : impactData && impactData.percent_change !== null ? (
                  <div>
                    <p>
                      <strong>Price Impact:</strong>{' '}
                      <span style={{
                        color: impactData.percent_change > 0 ? '#059669' : '#dc2626'
                      }}>
                        {impactData.percent_change.toFixed(2)}%
                      </span>
                    </p>
                    {impactData.price_before && impactData.price_after && (
                      <p>
                        <strong>Before:</strong> ${impactData.price_before.toFixed(2)} →{' '}
                        <strong>After:</strong> ${impactData.price_after.toFixed(2)}
                      </p>
                    )}
                  </div>
                ) : impactData && impactData.error ? (
                  <p>Impact data unavailable</p>
                ) : null}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventList;