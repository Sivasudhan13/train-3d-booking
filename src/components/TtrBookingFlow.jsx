import React, { useEffect, useState } from 'react';
import { COACHES, berthLabel } from '../constants';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI / GPay / PhonePe' },
  { id: 'card', label: 'Debit / Credit Card' },
  { id: 'net', label: 'Net Banking' },
];

export default function TtrBookingFlow({
  cur,
  sel,
  who,
  age,
  price,
  playing,
  ttrPhase,
  onSetTtrPhase,
  onBackToPass,
  onCompletePayment,
}) {
  // stages: 'waiting' -> 'asking' -> 'phone_pay' -> 'handover'
  const [stage, setStage] = useState('waiting');
  const [showName, setShowName] = useState(false);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [payMethod, setPayMethod] = useState('upi');
  const [upiId, setUpiId] = useState('passenger@upi');
  const [paying, setPaying] = useState(false);
  const [err, setErr] = useState('');

  const berthText = [...sel].map((n) => berthLabel(cur, n)).join(', ');

  // Sequence: 1) "Wait... TTR is coming" while walking in from outside -> 2) Leans on card & reveals name -> 3) Speaks
  useEffect(() => {
    onSetTtrPhase('coming');
    const t1 = setTimeout(() => {
      onSetTtrPhase('leaning');
      setShowName(true);
    }, 1350);

    const t2 = setTimeout(() => {
      setStage('asking');
      if (playing && window.speechSynthesis) {
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(
            'Vanakkam! Naan TTR Murugan pesuren. Intha berth confirm pannalama? Ok sollunga.'
          );
          u.lang = 'en-IN';
          window.speechSynthesis.speak(u);
        } catch {
          // ignore
        }
      }
    }, 1850);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handlePayNow = () => {
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setErr('10-digit Phone Number enter pannunga.');
      return;
    }
    setErr('');
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      onSetTtrPhase('handover');
      setStage('handover');
      if (playing && window.speechSynthesis) {
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(
            'Nandri! Payment success. Idho unga ticket, happy journey!'
          );
          u.lang = 'en-IN';
          window.speechSynthesis.speak(u);
        } catch {
          // ignore
        }
      }
    }, 1400);
  };

  const handleCollectTicket = () => {
    onSetTtrPhase('leaving');
    setTimeout(() => {
      onCompletePayment({ phone, email, payMethod });
    }, 550);
  };

  return (
    <div className="ttr-flow-wrap">
      {stage === 'waiting' && (
        <div className="ttr-waiting-box">
          <div className="ttr-wait-dot" />
          <div>
            <strong className="ttr-wait-title">Wait... TTR is coming...</strong>
            <p className="ttr-wait-sub tamil-text">
              {showName
                ? 'TTR S. Murugan • Southern Railway (Pamban Express)'
                : 'சைடுல இருந்து TTR நடந்து வர்றாரு, கொஞ்சம் வெயிட் பண்ணுங்க...'}
            </p>
          </div>
        </div>
      )}

      {stage === 'asking' && (
        <div className="ttr-stage-card">
          <div className="ttr-name-reveal">
            <span className="ttr-speaker-tag">● TTR S. MURUGAN • SOUTHERN RAILWAY</span>
            <span className="ttr-leaning-note">Standing beside your berth card</span>
          </div>

          <div className="ttr-speech-bubble">
            <p className="tamil-text">
              &ldquo;வணக்கம் <strong>{who}</strong>! <strong>{COACHES[cur][0]}</strong> ({berthText})
              கன்ஃபார்ம் பண்ணலாமா? உங்க போன் நம்பர் &amp; ஆன்லைன் பேமெண்ட் பண்ண ஓகேவா?&rdquo;
            </p>
            <p className="ttr-sub-note">
              Total Fare: <strong>₹{price}</strong> • MS ⇄ RMM
            </p>
          </div>

          <div className="ttr-popup-prompt">
            <span className="ttr-prompt-q">TTR கேக்குறாரு — Proceed பண்ணலாமா? (ஓகேவா?)</span>
            <div className="row">
              <button type="button" className="go" onClick={() => setStage('phone_pay')}>
                ✓ ஓகே (Open Phone &amp; Pay)
              </button>
              <button type="button" onClick={onBackToPass}>
                Back
              </button>
            </div>
          </div>
        </div>
      )}

      {stage === 'phone_pay' && (
        <div className="ttr-phone-stage">
          <div className="phone-mockup">
            <div className="phone-notch">
              <span className="phone-cam" />
            </div>
            <div className="phone-screen">
              <div className="phone-status-bar">
                <span>PAMBAN PAY</span>
                <span className="phone-live-dot">● 5G</span>
              </div>

              <div className="phone-summary-box">
                <div className="phone-summary-top">
                  <span>{COACHES[cur][0]}</span>
                  <strong>₹{price}</strong>
                </div>
                <div className="phone-summary-sub">
                  {who} ({age} yrs) • Berth: {berthText}
                </div>
              </div>

              <label className="phone-field">
                <span>Phone Number *</span>
                <input
                  type="tel"
                  placeholder="98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>

              <label className="phone-field">
                <span>Email (Optional)</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <div className="phone-pay-methods">
                <span className="phone-label">Online Payment (Demo)</span>
                <div className="phone-method-pills">
                  {PAYMENT_METHODS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={payMethod === m.id}
                      onClick={() => setPayMethod(m.id)}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {payMethod === 'upi' && (
                <label className="phone-field">
                  <span>UPI ID (Dummy)</span>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                  />
                </label>
              )}

              {err && <p className="err-text">{err}</p>}

              <div className="phone-actions">
                <button
                  type="button"
                  className="go phone-pay-btn"
                  disabled={paying}
                  onClick={handlePayNow}
                >
                  {paying ? 'Processing Payment...' : `Pay ₹${price} Now`}
                </button>
                <button
                  type="button"
                  disabled={paying}
                  onClick={() => setStage('asking')}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {stage === 'handover' && (
        <div className="ttr-handover-stage">
          <div className="ttr-speech-bubble">
            <span className="ttr-speaker-tag">● TTR S. MURUGAN • PAYMENT RECEIVED ₹{price}</span>
            <p className="tamil-text">
              &ldquo;நன்றி <strong>{who}</strong>! பேமெண்ட் சக்ஸஸ் ஆகிடுச்சு. இதோ கையில டிக்கெட் நீட்டுறேன் — கிளிக் பண்ணி வாங்கிக்கோங்க. இனிய பயணம்!&rdquo;
            </p>
          </div>

          <button
            type="button"
            className="handed-ticket-card"
            onClick={handleCollectTicket}
          >
            <span className="handed-ticket-badge">🎫 TTR HANDING OVER TICKET • CLICK TO COLLECT</span>
            <strong>{COACHES[cur][0]} — Berth {berthText}</strong>
            <span>Tap here to collect your confirmed Demo Ticket →</span>
          </button>
        </div>
      )}
    </div>
  );
}
