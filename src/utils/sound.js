class TrainAudioEngine {
  constructor() {
    this.ac = null;
    this.vol = null;
    this.beat = null;
    this.playing = false;
    this.volumeLevel = 0.8;
  }

  setVolume(v) {
    this.volumeLevel = +v;
    if (this.vol) {
      this.vol.gain.value = this.volumeLevel;
    }
  }

  noise(sec) {
    const b = this.ac.createBuffer(1, this.ac.sampleRate * sec, this.ac.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = this.ac.createBufferSource();
    n.buffer = b;
    return n;
  }

  hit(t, freq, level, len) {
    if (!this.ac || !this.vol) return;
    const n = this.noise(len);
    const f = this.ac.createBiquadFilter();
    const g = this.ac.createGain();
    f.type = 'lowpass';
    f.frequency.value = freq;
    g.gain.setValueAtTime(level, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    n.connect(f).connect(g).connect(this.vol);
    n.start(t);
  }

  horn() {
    if (!this.ac || !this.vol) return;
    const t = this.ac.currentTime;
    [311, 370].forEach((hz) => {
      const o = this.ac.createOscillator();
      const g = this.ac.createGain();
      o.type = 'sawtooth';
      o.frequency.value = hz;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.09, t + 0.1);
      g.gain.setValueAtTime(0.09, t + 1.3);
      g.gain.linearRampToValueAtTime(0, t + 1.6);
      o.connect(g).connect(this.vol);
      o.start(t);
      o.stop(t + 1.7);
    });
  }

  toggle() {
    if (!this.ac) {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return false;
      this.ac = new A();
      this.vol = this.ac.createGain();
      this.vol.gain.value = this.volumeLevel;
      this.vol.connect(this.ac.destination);
      const n = this.noise(3);
      const f = this.ac.createBiquadFilter();
      const g = this.ac.createGain();
      n.loop = true;
      f.type = 'lowpass';
      f.frequency.value = 160;
      g.gain.value = 0.35;
      n.connect(f).connect(g).connect(this.vol);
      n.start();
    }

    this.playing = !this.playing;
    clearInterval(this.beat);
    if (!this.playing) {
      this.ac.suspend();
      return false;
    }

    this.ac.resume();
    this.horn();
    let count = 0;
    this.beat = setInterval(() => {
      if (!this.ac) return;
      const t = this.ac.currentTime + 0.05;
      [0, 0.13, 0.42, 0.55].forEach((o) => this.hit(t + o, 900, 0.5, 0.09));
      if (++count % 14 === 0) this.horn();
    }, 1100);
    return true;
  }

  ensurePlayingAndHorn() {
    if (!this.playing) {
      return this.toggle();
    }
    this.horn();
    return true;
  }

  destroy() {
    clearInterval(this.beat);
    if (this.ac) {
      this.ac.close().catch(() => {});
      this.ac = null;
    }
    this.playing = false;
  }
}

export const trainAudio = new TrainAudioEngine();
