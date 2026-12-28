import React, { useState } from 'react';
import { COACHES, perCoach, bayOf, berthLabel, isBerthTaken } from '../constants';

const STATIONS = [
  'Chennai Egmore (MS)',
  'Tambaram (TBM)',
  'Villupuram (VM)',
  'Tiruchirappalli (TPJ)',
  'Ramanathapuram (RMD)',
  'Mandapam (MMM)',
  'Rameswaram (RMM)',
];

export default function QuickBookingBar({
  step,
  cur,
  sel,
  inside,
  toilet,
  booked,
  onSelectCoach,
  onToggleBerth,
  onSetInside,
  onSetToilet,
  onContinueToTtr,
  onCameraPreset,
}) {
  const [tripType, setTripType] = useState('oneway');
  const [from, setFrom] = useState('Chennai Egmore (MS)');
  const [to, setTo] = useState('Rameswaram (RMM)');
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  });
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [showSeats, setShowSeats] = useState(false);

  const pCount = perCoach(cur);
  const price = sel.size * COACHES[cur][1];
  const bay = bayOf(cur, inside || pCount + 1);
  const seatsOpen = showSeats || step === 'berth';

  const handleCoachClick = (idx) => {
    setShowSeats(true);
    onSelectCoach(idx);
  };

  return (
    <div className="quick-dock-wrap">
      <div className="quick-dock-card">
        <div className="quick-dock-top">
          <div className="trip-toggle-pill" role="tablist" aria-label="Trip type">
            <button
              type="button"
              role="tab"
              aria-selected={tripType === 'round'}
              className={tripType === 'round' ? 'is-active' : ''}
              onClick={() => setTripType('round')}
            >
              ⇄ Round trip
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tripType === 'oneway'}
              className={tripType === 'oneway' ? 'is-active' : ''}
              onClick={() => setTripType('oneway')}
            >
              → One way
            </button>
          </div>

          <div className="quick-cam-pills" aria-label="Quick 3D Camera Views">
            <button
              type="button"
              onClick={() => {
                setShowSeats(false);
                onCameraPreset('bridge');
              }}
            >
              🎥 Bridge View
            </button>
            <button
              type="button"
              onClick={() => {
                setShowSeats(false);
                onCameraPreset('driver');
              }}
            >
              🚆 Driver Cam
            </button>
            <button
              type="button"
              onClick={() => {
                setShowSeats(false);
                onCameraPreset('lift');
              }}
            >
              🚢 Lift Span
            </button>
          </div>
        </div>

        {/* Coach 1, Coach 2, Coach 3, Coach 4 Direct 3D Interior Switcher */}
        <div className="quick-coach-bar">
          <span className="quick-coach-label">Select Coach (3D Interior):</span>
          <div className="quick-coach-pills">
            {COACHES.map((c, idx) => (
              <button
                key={c[0]}
                type="button"
                className={seatsOpen && cur === idx ? 'is-active' : ''}
                onClick={() => handleCoachClick(idx)}
              >
                Coach {idx + 1} • {c[0]} (₹{c[1]})
              </button>
            ))}
          </div>
        </div>

        {/* Embedded Live Berth / Seat Booking inside the same card */}
        {seatsOpen ? (
          <div className="quick-seat-panel">
            <div className="quick-seat-toolbar">
              <div className="quick-seat-title">
                <strong>
                  Coach {cur + 1} — {COACHES[cur][0]}
                </strong>
                <span>Click any berth to preview in 3D above &amp; reserve</span>
              </div>

              <div className="quick-seat-controls">
                {inside > 0 && (
                  <>
                    <button
                      type="button"
                      disabled={bay === 0}
                      onClick={() => onSetInside((bay - 1) * pCount + 1)}
                    >
                      ◀ Munnadi
                    </button>
                    <button
                      type="button"
                      disabled={bay === 5}
                      onClick={() => onSetInside((bay + 1) * pCount + 1)}
                    >
                      Adutha bay ▶
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => onSetInside(inside ? 0 : pCount + 1)}
                >
                  {inside ? 'Top view' : 'Ulla po'}
                </button>
                <button
                  type="button"
                  onClick={() => onSetToilet(!toilet)}
                >
                  {toilet ? 'Berth view' : 'Toilet'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSeats(false)}
                >
                  Trip Info
                </button>
              </div>
            </div>

            <div
              className="quick-berth-grid"
              style={{ gridTemplateColumns: `repeat(${pCount === 8 ? 8 : 6}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: pCount * 6 }, (_, i) => {
                const n = i + 1;
                return (
                  <button
                    key={n}
                    type="button"
                    disabled={isBerthTaken(booked, cur, n)}
                    aria-pressed={sel.has(n)}
                    onClick={() => onToggleBerth(n)}
                  >
                    {berthLabel(cur, n)}
                  </button>
                );
              })}
            </div>

            <div className="quick-seat-footer">
              <div className="quick-selected-info">
                {sel.size > 0 ? (
                  <div className="quick-live-pills">
                    <span>Live Selected (₹{price}):</span>
                    {[...sel].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className="live-seat-pill"
                        title="Click to remove"
                        onClick={() => onToggleBerth(n)}
                      >
                        {berthLabel(cur, n)} ✕
                      </button>
                    ))}
                  </div>
                ) : (
                  <span>Tap any berth in 3D above or here to select</span>
                )}
              </div>
              <button
                type="button"
                className="quick-get-tickets-btn"
                disabled={sel.size === 0}
                onClick={onContinueToTtr}
              >
                {sel.size > 0 ? `Confirm ₹${price} →` : 'Select a Berth'}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="quick-dock-fields">
              <label className="quick-field">
                <span>From</span>
                <select value={from} onChange={(e) => setFrom(e.target.value)}>
                  {STATIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label className="quick-field">
                <span>To</span>
                <select value={to} onChange={(e) => setTo(e.target.value)}>
                  {STATIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label className="quick-field">
                <span>Date</span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
            </div>

            <div className="quick-dock-bottom">
              <div className="travellers-group">
                <span className="travellers-label">Travellers</span>
                <div className="travellers-counters">
                  <div className="counter-unit">
                    <button
                      type="button"
                      aria-label="Decrease adults"
                      onClick={() => setAdults((n) => Math.max(1, n - 1))}
                    >
                      −
                    </button>
                    <span>
                      {adults} {adults === 1 ? 'Adult' : 'Adults'}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase adults"
                      onClick={() => setAdults((n) => Math.min(6, n + 1))}
                    >
                      +
                    </button>
                  </div>

                  <div className="counter-unit">
                    <button
                      type="button"
                      aria-label="Decrease children"
                      onClick={() => setChildren((n) => Math.max(0, n - 1))}
                    >
                      −
                    </button>
                    <span>
                      {children} {children === 1 ? 'Child' : 'Children'}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase children"
                      onClick={() => setChildren((n) => Math.min(4, n + 1))}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="quick-get-tickets-btn"
                onClick={() => handleCoachClick(cur)}
              >
                Get Tickets
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
