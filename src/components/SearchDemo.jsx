import React, { useState } from "react";
import { FiMapPin } from "react-icons/fi";

const events = {
  "New York": [["May 02", "Jazz in the Park"], ["May 11", "Independent Film Night"]],
  "Los Angeles": [["May 04", "Outdoor Cinema"], ["May 18", "Sunset Sessions"]],
};

export default function SearchDemo() {
  const [city, setCity] = useState("New York");
  return (
    <div className="sample">
      <div className="sample-label">Sample events · Local demo</div>
      <label className="city">
        <FiMapPin aria-hidden="true" />
        <select aria-label="Filter events by city" value={city} onChange={e => setCity(e.target.value)}>
          {Object.keys(events).map(place => <option key={place}>{place}</option>)}
        </select>
      </label>
      <ul className="results" aria-live="polite" aria-label="Sample results" aria-atomic="true">
        {events[city].map(([date, title]) => (
          <li key={title}><span>{date}</span><strong>{title}</strong></li>
        ))}
      </ul>
    </div>
  );
}
