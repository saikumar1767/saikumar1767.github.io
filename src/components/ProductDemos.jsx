import React, { useState } from "react";
import { FiMapPin } from "react-icons/fi";

// The project's main.py rounds VADER compound scores to three decimals.
const sentiment = -0.599;
const format = value => (value > 0 ? "+" : "") + value.toFixed(2);

export function SentimentDemo() {
  const [momentum, setMomentum] = useState(0.75);
  const flagged = sentiment < -0.3 && momentum > 0.5;
  return (
    <div className="sample">
      <div className="sample-label">Synthetic headline</div>
      <p>“Acme reports heavy losses and cuts its forecast”</p>
      <div className="score">VADER sentiment <strong>{sentiment}</strong></div>
      <label className="score" htmlFor="momentum">Simulated momentum <strong>{format(momentum)}</strong></label>
      <input type="range" className="interactive" id="momentum" min="-1" max="1" step="0.05"
        value={momentum} onChange={e => setMomentum(Number(e.target.value))} />
      <div className="flag" role="status">
        {flagged ? "Watchlist · Negative news despite high momentum" : "Normal · Momentum is at or below +0.50"}
      </div>
    </div>
  );
}

const events = {
  "New York": [["May 02", "Jazz in the Park"], ["May 11", "Independent Film Night"]],
  "Los Angeles": [["May 04", "Outdoor Cinema"], ["May 18", "Sunset Sessions"]],
};

export function SearchDemo() {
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
