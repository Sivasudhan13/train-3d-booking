import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const KEY_STATIONS = [
  'Chennai Egmore (MS)',
  'Tambaram',
  'Villupuram',
  'Tiruchirappalli',
  'Karaikudi',
  'Manamadurai',
  'Ramanathapuram',
  'Mandapam',
  'Pamban Bridge',
  'Rameswaram (RMM)',
];

export default function DiscoverTrain() {
  const [ref, visible] = useScrollReveal();

  return (
    <section
      id="about-train"
      ref={ref}
      className={`editorial-section discover-section reveal-block ${visible ? 'is-visible' : ''}`}
    >
      <div className="section-container">
        <div className="editorial-split">
          <div className="editorial-media">
            <div className="scenic-frame">
              <img
                src="/images/pamban-express-crossing.jpg"
                alt="Pamban Express crossing the iconic Pamban railway sea bridge toward Rameswaram"
                loading="lazy"
              />
              <div className="scenic-frame-badge">Train 16851 / 16852 • Coastal Heritage</div>
            </div>
          </div>

          <div className="editorial-content">
            <span className="section-eyebrow">ABOUT THE TRAIN • இரயில் விவரம்</span>
            <h2 className="display-heading left-heading">
              Discover the Iconic <span className="sunset-highlight">Pamban Express</span>
            </h2>
            <p className="body-copy">
              More than just a train journey, Pamban Express offers an opportunity to experience the
              beauty of coastal Tamil Nadu and the remarkable railway connection to Rameswaram.
            </p>

            <div className="route-info-grid">
              <div className="route-stat">
                <span className="stat-label">Route</span>
                <span className="stat-value">Chennai Egmore ⇄ Rameswaram</span>
              </div>
              <div className="route-stat">
                <span className="stat-label">Highlight</span>
                <span className="stat-value">2.06 km Palk Strait Sea Crossing</span>
              </div>
              <div className="route-stat">
                <span className="stat-label">Coaches</span>
                <span className="stat-value">Sleeper, AC 3 Tier, AC 2 Tier &amp; Chair Car</span>
              </div>
              <div className="route-stat">
                <span className="stat-label">Tamil</span>
                <span className="stat-value tamil-text">சென்னை எழும்பூர் — ராமேஸ்வரம்</span>
              </div>
            </div>

            <div className="stations-wrap">
              <span className="stations-title">Important Stations Along the Route</span>
              <div className="stations-pills">
                {KEY_STATIONS.map((station) => (
                  <span key={station} className="station-pill">
                    {station}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
