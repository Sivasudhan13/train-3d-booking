import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function BridgeGallery() {
  const [ref, visible] = useScrollReveal();

  return (
    <section
      id="bridge-experience"
      ref={ref}
      className={`editorial-section gallery-section reveal-block ${visible ? 'is-visible' : ''}`}
    >
      <div className="section-container">
        <div className="centered-container section-header-gap">
          <span className="section-eyebrow">PAMBAN BRIDGE • பாம்பன் பாலம்</span>
          <h2 className="display-heading">
            Where the <span className="sunset-highlight">Sea Meets</span> the Railway
          </h2>
          <p className="lead-copy">
            Experience the extraordinary beauty of the Pamban Bridge, where railway engineering
            meets the endless blue ocean.
          </p>
        </div>

        <div className="asymmetric-gallery">
          <figure className="gallery-card gallery-featured">
            <img
              src="/images/pamban-bridge-aerial.jpg"
              alt="Aerial view of the Pamban railway sea bridge and Scherzer rolling lift span over turquoise waters"
              loading="lazy"
            />
            <figcaption>
              <strong>The Scherzer Rolling Lift Span</strong>
              <span>Engineering marvel opening to let ships glide through the Palk Strait</span>
            </figcaption>
          </figure>

          <div className="gallery-side-stack">
            <figure className="gallery-card gallery-organic-top">
              <img
                src="/images/pamban-ocean-waves.jpg"
                alt="Turquoise ocean waves rolling past the historic piers of Pamban Bridge"
                loading="lazy"
              />
              <figcaption>
                <strong>Turquoise Palk Strait</strong>
                <span>Endless emerald &amp; sapphire currents beneath the tracks</span>
              </figcaption>
            </figure>

            <div className="gallery-bottom-pair">
              <figure className="gallery-card gallery-organic-left">
                <img
                  src="/images/rameswaram-coast.jpg"
                  alt="Rameswaram coastal sunrise with coconut palms and calm sea"
                  loading="lazy"
                />
                <figcaption>
                  <strong>Rameswaram Coast</strong>
                  <span>Golden sunrise over Mandapam &amp; island shores</span>
                </figcaption>
              </figure>

              <figure className="gallery-card gallery-organic-right">
                <img
                  src="/images/coach-window-view.jpg"
                  alt="Ocean view from an Indian Railways passenger coach window on Pamban Bridge"
                  loading="lazy"
                />
                <figcaption>
                  <strong>Window Seat Horizon</strong>
                  <span>Salt breeze &amp; panoramic sea views from your berth</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
