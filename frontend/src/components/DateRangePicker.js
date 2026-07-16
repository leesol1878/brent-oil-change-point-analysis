 
import React, { useState } from 'react';

const DateRangePicker = ({ dateRange, setDateRange }) => {
  const [tempRange, setTempRange] = useState(dateRange);

  const handleApply = () => {
    setDateRange(tempRange);
  };

  const handleReset = () => {
    const resetRange = {
      start: '1987-05-20',
      end: '2022-11-14'
    };
    setTempRange(resetRange);
    setDateRange(resetRange);
  };

  return (
    <div className="date-range-picker">
      <div className="picker-group">
        <label>Start Date</label>
        <input
          type="date"
          value={tempRange.start}
          onChange={(e) => setTempRange({ ...tempRange, start: e.target.value })}
        />
      </div>
      
      <div className="picker-group">
        <label>End Date</label>
        <input
          type="date"
          value={tempRange.end}
          onChange={(e) => setTempRange({ ...tempRange, end: e.target.value })}
        />
      </div>
      
      <div className="picker-actions">
        <button onClick={handleApply} className="btn-apply">
          Apply
        </button>
        <button onClick={handleReset} className="btn-reset">
          Reset
        </button>
      </div>
    </div>
  );
};

export default DateRangePicker;