import React, { useState } from 'react';
import { COACHES, RIDES, perCoach, bayOf, berthLabel, isBerthTaken } from '../constants';
import TtrBookingFlow from './TtrBookingFlow';
import RealisticTtrFigure from './RealisticTtrFigure';
import TrainTicketCard from './TrainTicketCard';

const LIFT_STATUS_TEXT = [
  'Train palam kitta varudhu...',
  'Train nikkudhu. Palam mela thirakkudhu.',
  'Periya ship palathukku keezha pogudhu.',
  'Palam keezha irangudhu.',
  'Vazhi clear. Train kelambudhu!',
];

export default function BookingPanel({
  step,
  cur,
  sel,
  inside,
  seatWin,
  toilet,
  ride,
  film,
  lv,
  who,
  booked,
  liftPhase,
  playing,
  onGo,
  onSetCur,
  onEnterCoach,
  onToggleBerth,
  onSetInside,
  onSetSeatWin,
  onSetToilet,
  onSetRide,
  onSetFilm,
  onSetLv,
  onToggleSunset,
  onRestartLift,
  onHorn,
  onSetWho,
  onConfirmBooking,
  onScrollToHero,
}) {
  const [age, setAge] = useState('');
  const [err, setErr] = useState('');
  const [ttrMode, setTtrMode] = useState(false);
  const [ttrPhase, setTtrPhase] = useState('coming');
  const [payMeta, setPayMeta] = useState(null);

  const pCount = perCoach(cur);
  const price = sel.size * COACHES[cur][1];
  const bay = bayOf(cur, inside || pCount + 1);

  const handleBookSubmit = () => {
    if (!who.trim() || !(Number(age) > 0)) {
      setErr('Peyar-um age-um type pannunga.');
      return;
    }
    setErr('');
    setTtrMode(true);
  };

  return (
    <section id="booking-section" className="booking-section" aria-live="polite">
      <div className="booking-card-wrapper">
        {step === 'pass' && ttrMode && <RealisticTtrFigure phase={ttrPhase} />}
        <div className="booking-card">
        {step === 'trip' && (
          <div className="step-block">
            <div className="route-pill">MS ⇄ RMM • Demo Booking</div>
            <h2>சென்னை எழும்பூர் டு ராமேஸ்வரம்</h2>
            <p className="route-sub">Chennai Egmore to Rameswaram — Berth-a paathutu apram book pannunga.</p>
            <div className="row action-row">
              <button type="button" className="go" onClick={() => onGo('coach')}>
                Book a berth
              </button>
              <button
                type="button"
                onClick={() => {
                  onGo('lift');
                  onScrollToHero();
                }}
              >
                🚢 Palam thirakkum kaatchi
              </button>
              <button
                type="button"
                onClick={() => {
                  onSetRide(1);
                  onGo('exp');
                  onScrollToHero();
                }}
              >
                Realistic train experience
              </button>
            </div>
          </div>
        )}

        {step === 'exp' && (
          <div className="step-block">
            <div className="step-head">
              <h2>Realistic train experience</h2>
              <button type="button" className="mini-hero-btn" onClick={onScrollToHero}>
                ↑ 3D View
              </button>
            </div>
            <p>Palam mela payanam pannunga. View-a maathunga.</p>
            <div className="row">
              {RIDES.map((n, i) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={i === ride && !film}
                  onClick={() => {
                    onSetRide(i);
                    onSetFilm(false);
                    onScrollToHero();
                  }}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                className="go"
                aria-pressed={film}
                onClick={() => {
                  onSetFilm(true);
                  onScrollToHero();
                }}
              >
                🎬 Cinematic
              </button>
            </div>
            <div className="row">
              <button type="button" className="go" onClick={onHorn}>
                {playing ? 'Horn adi' : '🔊 Sound & Horn'}
              </button>
              <button type="button" onClick={() => onGo('trip')}>
                Back
              </button>
            </div>
          </div>
        )}

        {step === 'lift' && (
          <div className="step-block">
            <div className="step-head">
              <h2>Pamban lift palam</h2>
              <button type="button" className="mini-hero-btn" onClick={onScrollToHero}>
                ↑ 3D View
              </button>
            </div>
            <p id="st" className="lift-status">
              {LIFT_STATUS_TEXT[liftPhase] || LIFT_STATUS_TEXT[0]}
            </p>
            <div className="row">
              {['Full view', 'Ship view', 'Train view'].map((n, i) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={i === lv}
                  onClick={() => {
                    onSetLv(i);
                    onScrollToHero();
                  }}
                >
                  {n}
                </button>
              ))}
              <button type="button" onClick={onToggleSunset}>
                🌅 Sunset
              </button>
            </div>
            <div className="row">
              <button
                type="button"
                className="go"
                onClick={() => {
                  onRestartLift();
                  onScrollToHero();
                }}
              >
                Marubadiyum paaru
              </button>
              <button type="button" onClick={() => onGo('trip')}>
                Back
              </button>
            </div>
          </div>
        )}

        {step === 'coach' && (
          <div className="step-block">
            <div className="step-head">
              <h2>Coach select pannunga</h2>
              <button type="button" className="mini-hero-btn" onClick={onScrollToHero}>
                ↑ 3D Train
              </button>
            </div>
            <div className="row">
              {COACHES.map((c, i) => (
                <button
                  key={c[0]}
                  type="button"
                  aria-pressed={i === cur}
                  onClick={() => onSetCur(i)}
                >
                  {c[0]} ₹{c[1]}
                </button>
              ))}
            </div>
            <div className="row">
              <button type="button" className="go" onClick={onEnterCoach}>
                {COACHES[cur][0]} kulla po
              </button>
              <button type="button" onClick={() => onGo('trip')}>
                Back
              </button>
            </div>
          </div>
        )}

        {step === 'berth' && seatWin && (
          <div className="step-block">
            <div className="step-head">
              <h2>Window seat</h2>
              <button type="button" className="mini-hero-btn" onClick={onScrollToHero}>
                ↑ 3D View
              </button>
            </div>
            <p>Viral-a izhuthu suthi paarunga.</p>
            <div className="row">
              <button type="button" className="go" onClick={() => onSetSeatWin(false)}>
                Coach-ku thirumbu
              </button>
            </div>
          </div>
        )}

        {step === 'berth' && !seatWin && (
          <div className="step-block">
            <div className="step-head">
              <h2>
                {COACHES[cur][0]}
                {cur === 3 ? ', seat' : ', berth'} select pannunga
              </h2>
              <button type="button" className="mini-hero-btn" onClick={onScrollToHero}>
                ↑ 3D Interior
              </button>
            </div>

            <div className="row">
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
              {sel.size > 0 && (
                <button type="button" className="go" onClick={() => onGo('pass')}>
                  Continue ₹{price}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onSetToilet(!toilet);
                  onSetSeatWin(false);
                  if (!toilet) onScrollToHero();
                }}
              >
                {toilet ? 'Berth-ku thirumbu' : 'Indian toilet paaru'}
              </button>
              <button type="button" onClick={() => onGo('coach')}>
                Back
              </button>
            </div>

            {inside > 0 && !toilet && <p>Window-a thottaa window seat view varum.</p>}

            <div
              className="grid"
              style={{ gridTemplateColumns: `repeat(${pCount === 8 ? 4 : 3}, 1fr)` }}
            >
              {Array.from({ length: pCount * 6 }, (_, idx) => {
                const n = idx + 1;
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
          </div>
        )}

        {step === 'pass' && !ttrMode && (
          <div className="step-block">
            <h2>Passenger details</h2>
            <input
              type="text"
              placeholder="Unga peyar"
              aria-label="Passenger name"
              value={who}
              onChange={(e) => onSetWho(e.target.value)}
            />
            <input
              type="number"
              min="1"
              placeholder="Age"
              aria-label="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
            <div className="row">
              <button type="button" className="go" onClick={handleBookSubmit}>
                Confirm &amp; Call TTR ₹{price}
              </button>
              <button type="button" onClick={() => onGo('berth')}>
                Back
              </button>
            </div>
            {err && <p className="err-text">{err}</p>}
          </div>
        )}

        {step === 'pass' && ttrMode && (
          <TtrBookingFlow
            cur={cur}
            sel={sel}
            who={who}
            age={age}
            price={price}
            playing={playing}
            ttrPhase={ttrPhase}
            onSetTtrPhase={setTtrPhase}
            onBackToPass={() => setTtrMode(false)}
            onCompletePayment={(meta) => {
              setPayMeta(meta);
              setTtrMode(false);
              onConfirmBooking();
            }}
          />
        )}

        {step === 'ticket' && (
          <TrainTicketCard
            cur={cur}
            sel={sel}
            who={who}
            payMeta={payMeta}
            price={price}
            onBookAnother={() => {
              setPayMeta(null);
              onGo('trip');
            }}
          />
        )}
        </div>
      </div>
    </section>
  );
}
