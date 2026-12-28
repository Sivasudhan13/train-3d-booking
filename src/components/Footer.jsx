import React from 'react';

export default function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer id="footer-contact" className="site-footer">
      <div className="section-container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-logo">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="3" width="16" height="14" rx="3" />
                <path d="M4 11h16" />
                <path d="M12 3v8" />
                <path d="m8 17-2 4" />
                <path d="m16 17 2 4" />
              </svg>
              <span>Pamban Express</span>
            </div>
            <p className="footer-desc">
              A cinematic 3D coastal railway experience celebrating the iconic Chennai Egmore to
              Rameswaram journey across the Pamban sea bridge.
            </p>
            <p className="footer-tamil tamil-text">கடல் மேல் ட்ரெயின் பயணம் • சென்னை — ராமேஸ்வரம்</p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#hero-section" onClick={(e) => scrollTo(e, '#hero-section')}>Home</a></li>
              <li><a href="#about-train" onClick={(e) => scrollTo(e, '#about-train')}>About the Train</a></li>
              <li><a href="#bridge-experience" onClick={(e) => scrollTo(e, '#bridge-experience')}>Journey Experience</a></li>
              <li><a href="#booking-section" onClick={(e) => scrollTo(e, '#booking-section')}>Interactive Booking</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Booking Guide</h4>
            <ul>
              <li><a href="#booking-guide" onClick={(e) => scrollTo(e, '#booking-guide')}>How to Book</a></li>
              <li><a href="#booking-guide" onClick={(e) => scrollTo(e, '#booking-guide')}>Coach &amp; Berth Guide</a></li>
              <li><a href="#booking-section" onClick={(e) => scrollTo(e, '#booking-section')}>Demo Ticket Policy</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><span>Chennai Egmore (MS) — Rameswaram (RMM)</span></li>
              <li><a href="mailto:hello@pambanexpress.demo">hello@pambanexpress.demo</a></li>
              <li><span>Demo Experience • Not Official IRCTC</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Pamban Express Demo Experience. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#footer-contact" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#footer-contact" onClick={(e) => e.preventDefault()}>Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
