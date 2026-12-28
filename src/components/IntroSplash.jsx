import React, { useEffect, useState } from 'react';

export default function IntroSplash() {
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 1750);
    const t2 = setTimeout(() => setDone(true), 2350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`intro-splash ${fading ? 'is-fading' : ''}`}
      onClick={() => {
        setFading(true);
        setTimeout(() => setDone(true), 350);
      }}
      role="status"
      aria-label="Book Your Train with 3D Train Booking Experience"
    >
      <div className="intro-splash-ring" aria-hidden="true" />
      <div className="intro-splash-inner">
        <span className="intro-splash-tag">● PAMBAN EXPRESS • MS ⇄ RMM</span>
        <h1 className="intro-splash-title">BOOK YOUR TRAIN</h1>
        <p className="intro-splash-sub">with 3D Train Booking Experience</p>
      </div>
    </div>
  );
}
