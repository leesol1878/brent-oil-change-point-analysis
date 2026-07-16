 
import React from 'react';

const MetricsCard = ({ title, value, icon }) => {
  return (
    <div className="metrics-card">
      <div className="metrics-icon">{icon}</div>
      <div className="metrics-content">
        <div className="metrics-title">{title}</div>
        <div className="metrics-value">{value}</div>
      </div>
    </div>
  );
};

export default MetricsCard;