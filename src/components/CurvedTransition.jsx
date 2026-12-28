import React from 'react';

export default function CurvedTransition() {
  return (
    <div className="hero-curve-transition" aria-hidden="true">
      <div className="hero-curve-glow" />
      <svg
        className="hero-curve-svg"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="mildCurveFade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--coastal-bg)" stopOpacity="0.18" />
            <stop offset="55%" stopColor="var(--coastal-bg)" stopOpacity="0.65" />
            <stop offset="100%" stopColor="var(--coastal-bg)" stopOpacity="0.98" />
          </linearGradient>
        </defs>
        <path
          d="M0,34 C320,66 640,8 960,42 C1180,64 1330,30 1440,22 L1440,72 L0,72 Z"
          fill="url(#mildCurveFade)"
        />
      </svg>
    </div>
  );
}
