import React, { useEffect, useState } from 'react';
import SettingsDrawer from './SettingsDrawer';

const NAV_LINKS = [
  { label: 'Home', href: '#hero-section' },
  { label: 'About the Train', href: '#about-train' },
  { label: 'Journey Experience', href: '#bridge-experience' },
  { label: 'Booking Guide', href: '#booking-guide' },
  { label: 'Contact', href: '#footer-contact' },
];

export default function Navbar({ optsOpen, onToggleOpts, opt, onUpdateOpt }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`site-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-inner">
        <a
          href="#hero-section"
          className="navbar-brand"
          onClick={(e) => handleNavClick(e, '#hero-section')}
        >
          <span className="brand-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="3" width="16" height="14" rx="3" />
              <path d="M4 11h16" />
              <path d="M12 3v8" />
              <path d="m8 17-2 4" />
              <path d="m16 17 2 4" />
              <circle cx="8.5" cy="14" r="1" />
              <circle cx="15.5" cy="14" r="1" />
            </svg>
          </span>
          <span className="brand-text">Pamban Express</span>
        </a>

        <nav className={`navbar-links ${menuOpen ? 'is-open' : ''}`} aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            id="gear"
            type="button"
            className="nav-settings-btn"
            aria-expanded={optsOpen}
            aria-label="Scene Settings"
            onClick={onToggleOpts}
          >
            <span aria-hidden="true">⚙️</span>
            <span className="nav-settings-label">Settings</span>
          </button>

          <button
            type="button"
            className="nav-hamburger"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <SettingsDrawer open={optsOpen} opt={opt} onUpdateOpt={onUpdateOpt} />
    </header>
  );
}
