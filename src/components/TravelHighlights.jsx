import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const HIGHLIGHTS = [
  {
    title: 'Iconic Pamban Bridge',
    desc: 'Cross India’s legendary sea railway span above the shimmering Palk Strait.',
    img: '/images/pamban-bridge-aerial.jpg',
    tag: 'Heritage Span',
  },
  {
    title: 'Beautiful Coastal Views',
    desc: 'Watch fishing boats, coral reefs, and Rameswaram palms pass your window.',
    img: '/images/rameswaram-coast.jpg',
    tag: 'Ocean Panorama',
  },
  {
    title: 'Interactive Coach Experience',
    desc: 'Step inside 3D coaches, inspect bays, and preview your exact window seat.',
    img: '/images/coach-window-view.jpg',
    tag: '3D Exploration',
  },
  {
    title: 'Convenient Booking',
    desc: 'Select your coach, pick an open berth, and generate a demo ticket in moments.',
    img: '/images/pamban-express-crossing.jpg',
    tag: 'Fast & Clear',
  },
];

export default function TravelHighlights() {
  const [ref, visible] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`editorial-section highlights-section reveal-block ${visible ? 'is-visible' : ''}`}
    >
      <div className="section-container">
        <div className="highlights-header">
          <div>
            <span className="section-eyebrow">TRAVEL HIGHLIGHTS</span>
            <h2 className="display-heading left-heading">
              Crafted for <span className="sunset-highlight">Coastal Discovery</span>
            </h2>
          </div>
          <p className="body-copy highlights-intro">
            Four signature moments that make the Chennai Egmore to Rameswaram crossing unforgettable.
          </p>
        </div>

        <div className="highlights-row">
          {HIGHLIGHTS.map((item) => (
            <article key={item.title} className="highlight-card">
              <div className="highlight-media">
                <img src={item.img} alt={item.title} loading="lazy" />
                <span className="highlight-tag">{item.tag}</span>
              </div>
              <div className="highlight-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
