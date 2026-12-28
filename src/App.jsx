import React, { useCallback, useEffect, useState } from 'react';
import PambanScene from './components/PambanScene';
import HeroOverlay from './components/HeroOverlay';
import Navbar from './components/Navbar';
import IntroSplash from './components/IntroSplash';
import CurvedTransition from './components/CurvedTransition';
import QuickBookingBar from './components/QuickBookingBar';
import IntroAndFeatures from './components/IntroAndFeatures';
import BookingPanel from './components/BookingPanel';
import DiscoverTrain from './components/DiscoverTrain';
import BridgeGallery from './components/BridgeGallery';
import BookingGuide from './components/BookingGuide';
import TravelHighlights from './components/TravelHighlights';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import { DEFAULT_OPTIONS, perCoach, isBerthTaken } from './constants';
import { trainAudio } from './utils/sound';

export default function App() {
  const [booked, setBooked] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pb2') || '{}');
    } catch {
      return {};
    }
  });

  const [opt, setOpt] = useState(() => {
    try {
      return { ...DEFAULT_OPTIONS, ...JSON.parse(localStorage.getItem('pbo') || '{}') };
    } catch {
      return DEFAULT_OPTIONS;
    }
  });

  const [step, setStep] = useState('trip');
  const [cur, setCur] = useState(0);
  const [sel, setSel] = useState(() => new Set());
  const [inside, setInside] = useState(0);
  const [seatWin, setSeatWin] = useState(false);
  const [toilet, setToilet] = useState(false);
  const [ride, setRide] = useState(0);
  const [film, setFilm] = useState(false);
  const [lv, setLv] = useState(0);
  const [who, setWho] = useState('');
  const [liftPhase, setLiftPhase] = useState(0);
  const [liftTrigger, setLiftTrigger] = useState(0);
  const [resetOrbitTrigger, setResetOrbitTrigger] = useState(0);
  const [optsOpen, setOptsOpen] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    trainAudio.setVolume(opt.vol);
  }, [opt.vol]);

  useEffect(() => {
    return () => trainAudio.destroy();
  }, []);

  const updateOpt = useCallback((key, value) => {
    setOpt((prev) => {
      const next = { ...prev, [key]: value };
      try {
        localStorage.setItem('pbo', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const go = useCallback((s) => {
    setSeatWin(false);
    setResetOrbitTrigger((n) => n + 1);
    if (s === 'lift') {
      setLiftTrigger((n) => n + 1);
    }
    setFilm(false);
    setToilet(false);
    setStep(s);
    if (s === 'trip' || s === 'coach') {
      setSel(new Set());
      setInside(0);
    }
  }, []);

  const enterCoach = useCallback(() => {
    setSel(new Set());
    setInside(perCoach(cur) + 1);
    setSeatWin(false);
    setResetOrbitTrigger((n) => n + 1);
    setFilm(false);
    setToilet(false);
    setStep('berth');
  }, [cur]);

  const handleSelectCoach = useCallback((coachIndex) => {
    setCur(coachIndex);
    setSel(new Set());
    setInside(perCoach(coachIndex) + 1);
    setSeatWin(false);
    setResetOrbitTrigger((n) => n + 1);
    setFilm(false);
    setToilet(false);
    setStep('berth');
  }, []);

  const toggleBerth = useCallback(
    (n) => {
      if (isBerthTaken(booked, cur, n)) return;
      setSel((prev) => {
        const next = new Set(prev);
        if (next.has(n)) {
          next.delete(n);
        } else {
          next.add(n);
          setInside((currInside) => (currInside ? n : currInside));
        }
        return next;
      });
    },
    [booked, cur]
  );

  const confirmBooking = useCallback(() => {
    setBooked((prev) => {
      const next = {
        ...prev,
        [cur]: (prev[cur] || []).concat([...sel]),
      };
      try {
        localStorage.setItem('pb2', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    go('ticket');
  }, [cur, sel, go]);

  const handleToggleSound = useCallback(() => {
    const isNowPlaying = trainAudio.toggle();
    setPlaying(isNowPlaying);
  }, []);

  const handleHorn = useCallback(() => {
    const isNowPlaying = trainAudio.ensurePlayingAndHorn();
    setPlaying(isNowPlaying);
  }, []);

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('booking-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const scrollToHero = useCallback(() => {
    const el = document.getElementById('hero-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleCameraPreset = useCallback(
    (preset) => {
      if (preset === 'bridge') {
        go('trip');
      } else if (preset === 'driver') {
        setRide(1);
        go('exp');
      } else if (preset === 'lift') {
        go('lift');
      }
      scrollToHero();
    },
    [go, scrollToHero]
  );

  const handleQuickContinue = useCallback(() => {
    go('pass');
    scrollToBooking();
  }, [go, scrollToBooking]);

  return (
    <div className="app-shell">
      <IntroSplash />
      <Navbar
        optsOpen={optsOpen}
        onToggleOpts={() => setOptsOpen((v) => !v)}
        opt={opt}
        onUpdateOpt={updateOpt}
      />

      <section id="hero-section" className="hero-section">
        <PambanScene
          step={step}
          cur={cur}
          sel={sel}
          inside={inside}
          seatWin={seatWin}
          toilet={toilet}
          ride={ride}
          film={film}
          lv={lv}
          opt={opt}
          booked={booked}
          playing={playing}
          liftTrigger={liftTrigger}
          resetOrbitTrigger={resetOrbitTrigger}
          onSelectCoach={handleSelectCoach}
          onToggleBerth={toggleBerth}
          onEnterWindowSeat={() => {
            setSeatWin(true);
            setToilet(false);
          }}
          onLiftStatusChange={setLiftPhase}
          onHorn={() => trainAudio.horn()}
        />

        {film && <div id="cine" className="cine-overlay" />}

        <HeroOverlay step={step} onScrollToBooking={scrollToBooking} />

        <button
          id="snd"
          type="button"
          className="hero-control-btn sound-btn"
          aria-pressed={playing}
          onClick={handleToggleSound}
        >
          {playing ? '🔊 Sound off pannu' : '🔇 Sound on pannu'}
        </button>
      </section>

      <main className="editorial-main">
        <CurvedTransition />

        <QuickBookingBar
          step={step}
          cur={cur}
          sel={sel}
          inside={inside}
          toilet={toilet}
          booked={booked}
          onSelectCoach={handleSelectCoach}
          onToggleBerth={toggleBerth}
          onSetInside={setInside}
          onSetToilet={(v) => {
            setToilet(v);
            setSeatWin(false);
          }}
          onContinueToTtr={handleQuickContinue}
          onCameraPreset={handleCameraPreset}
        />

        <IntroAndFeatures />

        <BookingPanel
          step={step}
          cur={cur}
          sel={sel}
          inside={inside}
          seatWin={seatWin}
          toilet={toilet}
          ride={ride}
          film={film}
          lv={lv}
          who={who}
          booked={booked}
          liftPhase={liftPhase}
          playing={playing}
          onGo={go}
          onSetCur={setCur}
          onEnterCoach={enterCoach}
          onToggleBerth={toggleBerth}
          onSetInside={setInside}
          onSetSeatWin={(v) => {
            setSeatWin(v);
            if (v) scrollToHero();
          }}
          onSetToilet={setToilet}
          onSetRide={setRide}
          onSetFilm={setFilm}
          onSetLv={setLv}
          onToggleSunset={() => updateOpt('time', opt.time === 'sunset' ? 'eve' : 'sunset')}
          onRestartLift={() => setLiftTrigger((n) => n + 1)}
          onHorn={handleHorn}
          onSetWho={setWho}
          onConfirmBooking={confirmBooking}
          onScrollToHero={scrollToHero}
        />

        <DiscoverTrain />
        <BridgeGallery />
        <BookingGuide />
        <TravelHighlights />
        <FinalCta onBookNow={scrollToBooking} />
      </main>

      <Footer />
    </div>
  );
}
