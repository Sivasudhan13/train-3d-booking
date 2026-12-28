import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const FEATURE_CARDS = [
  {
    title: 'Seamless Booking',
    description:
      'Plan your journey and reserve your preferred travel experience with a simple and intuitive booking process.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M13 5v2" />
        <path d="M13 17v2" />
        <path d="M13 11v2" />
      </svg>
    ),
  },
  {
    title: 'Smart Berth Selection',
    description:
      'Explore coach layouts and select your preferred berth through an interactive visual experience.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
        <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z" />
        <path d="M5 18v2" />
        <path d="M19 18v2" />
      </svg>
    ),
  },
  {
    title: 'A Scenic Journey',
    description:
      'Discover the breathtaking beauty of the iconic Pamban railway bridge and its surrounding ocean views.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      </svg>
    ),
  },
];

export default function IntroAndFeatures() {
  const [introRef, introVisible] = useScrollReveal();
  const [featRef, featVisible] = useScrollReveal();

  return (
    <div className="coastal-intro-band">
      {/* 2. Premium Introduction Section */}
      <section
        ref={introRef}
        className={`editorial-section intro-section reveal-block ${introVisible ? 'is-visible' : ''}`}
      >
        <div className="section-container centered-container">
          <span className="section-eyebrow">PAMBAN EXPRESS • சென்னை எழும்பூர் — ராமேஸ்வரம்</span>
          <h2 className="display-heading">
            Book Your Next <span className="sunset-highlight">Train Trip</span> in{' '}
            <span className="sunset-highlight">Minutes</span>
          </h2>
          <p className="lead-copy">
            Discover a smarter way to plan your journey with Pamban Express. Explore the iconic sea
            bridge, experience seamless travel planning and reserve your preferred berth with ease.
          </p>
        </div>
      </section>

      {/* 4. Luxury & Speed in Modern Travel */}
      <section
        ref={featRef}
        className={`editorial-section features-section reveal-block ${featVisible ? 'is-visible' : ''}`}
      >
        <div className="section-container">
          <div className="centered-container section-header-gap">
            <h2 className="display-heading sub-display">
              Luxury &amp; Speed in <span className="sunset-highlight">Modern Travel</span>
            </h2>
            <p className="lead-copy">
              Every journey deserves comfort, convenience and unforgettable moments. Experience a
              smarter and more seamless way to travel.
            </p>
          </div>

          <div className="glass-cards-grid">
            {FEATURE_CARDS.map((card, idx) => (
              <article
                key={card.title}
                className="glass-feature-card"
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                <div className="glass-card-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
