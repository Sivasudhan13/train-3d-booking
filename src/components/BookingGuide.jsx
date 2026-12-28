import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const STEPS = [
  {
    num: '01',
    title: 'Explore the Train',
    desc: 'Discover the interactive 3D train and explore its coaches.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Select Your Coach',
    desc: 'Choose your preferred coach using the existing interactive 3D experience.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="6" width="18" height="11" rx="2" />
        <path d="M7 17v2" />
        <path d="M17 17v2" />
        <path d="M3 11h18" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Choose Your Berth',
    desc: 'Select an available berth using the existing booking functionality.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7v11" />
        <path d="M21 7v11" />
        <path d="M3 14h18" />
        <path d="M7 10h10" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Enter Passenger Details',
    desc: 'Provide the required passenger information.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </svg>
    ),
  },
  {
    num: '05',
    title: 'Confirm Your Booking',
    desc: 'Review your journey details and complete the booking process.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
  },
];

export default function BookingGuide() {
  const [ref, visible] = useScrollReveal();

  return (
    <section
      id="booking-guide"
      ref={ref}
      className={`editorial-section guide-section reveal-block ${visible ? 'is-visible' : ''}`}
    >
      <div className="section-container">
        <div className="centered-container section-header-gap">
          <span className="section-eyebrow">HOW TO BOOK • முன்பதிவு வழிகாட்டி</span>
          <h2 className="display-heading">
            Your Journey Begins in <span className="sunset-highlight">Just a Few Steps</span>
          </h2>
        </div>

        <div className="timeline-track">
          {STEPS.map((step) => (
            <div key={step.num} className="timeline-step">
              <div className="timeline-node">
                <span className="timeline-num">{step.num}</span>
                <span className="timeline-icon" aria-hidden="true">
                  {step.icon}
                </span>
              </div>
              <div className="timeline-body">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
