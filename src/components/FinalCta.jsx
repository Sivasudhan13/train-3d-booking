import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function FinalCta({ onBookNow }) {
  const [ref, visible] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`editorial-section cta-section reveal-block ${visible ? 'is-visible' : ''}`}
    >
      <div className="section-container">
        <div className="cta-banner">
          <div className="cta-glow" aria-hidden="true" />
          <span className="section-eyebrow cta-eyebrow">READY FOR DEPARTURE • பயணத்திற்கு தயாரா?</span>
          <h2 className="display-heading cta-heading">
            Ready for Your <span className="sunset-highlight">Next Journey?</span>
          </h2>
          <p className="cta-lead">
            Your unforgettable Pamban journey is just a few steps away. Explore the train and book
            your preferred berth today.
          </p>
          <div className="cta-actions">
            <button type="button" className="cta-primary-btn" onClick={onBookNow}>
              Book Your Journey Now
            </button>
            <span className="cta-secondary-text">
              Start exploring the interactive train experience.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
