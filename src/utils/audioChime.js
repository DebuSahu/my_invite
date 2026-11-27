// Synthesized sacred temple chimes & subtle tanpura harmonic shimmer using Web Audio API.
// Zero external media dependencies; respects user mute preference cleanly.

class SacredAudioEngine {
  constructor() {
    this.ctx = null;
    this.isAmbientActive = false;
    this.ambientNodes = null;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playBellNote(freq, startOffset = 0, duration = 2.8, volume = 0.08) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const partials = [
      { ratio: 1, gain: 1.0, decay: duration },
      { ratio: 2.0, gain: 0.45, decay: duration * 0.72 },
      { ratio: 3.01, gain: 0.22, decay: duration * 0.5 },
      { ratio: 4.18, gain: 0.1, decay: duration * 0.35 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * p.ratio, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume * p.gain, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    });
  }

  // Auspicious Rag Yaman / Bhupali-inspired temple bell arpeggio
  playOpeningBlessing() {
    const notes = [261.63, 329.63, 392.0, 493.88, 523.25];
    notes.forEach((freq, idx) => {
      this.playBellNote(freq, idx * 0.16, 3.2 - idx * 0.2, 0.055);
    });
  }

  playPetalChime() {
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playBellNote(freq, idx * 0.075, 1.8, 0.032);
    });
  }

  playDateRevealFanfare() {
    const notes = [392.0, 493.88, 587.33, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((freq, idx) => {
      this.playBellNote(freq, idx * 0.085, 2.5 - idx * 0.14, 0.048);
    });
  }

  playDiyaIgnite() {
    const notes = [329.63, 440.0, 587.33];
    notes.forEach((freq, idx) => {
      this.playBellNote(freq, idx * 0.06, 1.4, 0.04);
    });
  }

  playRevealTick(step = 0) {
    const scale = [392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 783.99];
    const freq = scale[step % scale.length];
    this.playBellNote(freq, 0, 0.55, 0.025);
  }

  startAmbientDrone() {
    const ctx = this.ensureContext();
    if (!ctx || this.isAmbientActive) return false;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.028, ctx.currentTime + 1.8);
    masterGain.connect(ctx.destination);

    // Warm Sa-Pa-Sa tanpura-like drone (C3, G3, C4)
    const freqs = [130.81, 196.0, 261.63];
    const oscs = freqs.map((f, i) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, ctx.currentTime);

      g.gain.setValueAtTime(i === 0 ? 0.5 : 0.28, ctx.currentTime);

      osc.connect(filter);
      filter.connect(g);
      g.connect(masterGain);
      osc.start();
      return osc;
    });

    // Subtle slow temple bell pulse every 7 seconds while enabled
    const pulseId = window.setInterval(() => {
      if (!this.isAmbientActive) return;
      const bellNotes = [523.25, 659.25, 587.33, 392.0];
      const pick = bellNotes[Math.floor(Math.random() * bellNotes.length)];
      this.playBellNote(pick, 0, 3.0, 0.022);
    }, 6500);

    this.ambientNodes = { masterGain, oscs, pulseId };
    this.isAmbientActive = true;
    return true;
  }

  stopAmbientDrone() {
    if (!this.isAmbientActive || !this.ambientNodes || !this.ctx) return;
    const { masterGain, oscs, pulseId } = this.ambientNodes;
    window.clearInterval(pulseId);

    try {
      const now = this.ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      window.setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {
            // ignore already stopped
          }
        });
      }, 650);
    } catch {
      // ignore audio teardown errors
    }

    this.ambientNodes = null;
    this.isAmbientActive = false;
  }
}

export const sacredAudio = new SacredAudioEngine();
