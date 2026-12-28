import React from 'react';

export default function HeroOverlay({ step, onScrollToBooking }) {
  if (step === 'trip') {
    return null;
  }

  return (
    <div className="hero-floating-bar">
      <button type="button" className="hero-scroll-pill" onClick={onScrollToBooking}>
        ↓ Controls &amp; Booking
      </button>
    </div>
  );
}
