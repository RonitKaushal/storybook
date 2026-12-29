/* =====================================================================
   PRETLOK — Synthesized Web Audio Folklore Ambience (Zero external files)
   ===================================================================== */
(function () {
  let ctx = null;
  let enabled = false;
  let masterGain = null;
  let windNode = null;
  let chimeTimer = null;

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0;
      masterGain.connect(ctx.destination);
    }
    return ctx;
  }

  function startAmbience() {
    const ac = ensureContext();
    if (!ac) return false;
    if (ac.state === 'suspended') ac.resume();

    // Soft filtered pink-ish night wind
    if (!windNode) {
      const bufferSize = ac.sampleRate * 2;
      const noiseBuffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 2.4;
      }
      const whiteNoise = ac.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ac.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;

      const windGain = ac.createGain();
      windGain.gain.value = 0.14;

      whiteNoise.connect(filter);
      filter.connect(windGain);
      windGain.connect(masterGain);
      whiteNoise.start(0);
      windNode = whiteNoise;
    }

    masterGain.gain.cancelScheduledValues(ac.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.65, ac.currentTime + 0.8);

    // Subtle distant temple/ghungroo chime every few seconds
    if (!chimeTimer) {
      chimeTimer = setInterval(() => {
        if (!enabled || !ctx) return;
        playBell(260 + Math.random() * 190, 0.035, 3.2);
      }, 6500);
    }
    enabled = true;
    playBell(329.6, 0.06, 2.5);
    return true;
  }

  function stopAmbience() {
    enabled = false;
    if (ctx && masterGain) {
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    }
  }

  function playBell(freq, vol, dur) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.1);
  }

  function playPageFlip() {
    if (!enabled || !ctx || !masterGain) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.09);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1800;
    const g = ctx.createGain();
    g.gain.value = 0.09;
    src.connect(f);
    f.connect(g);
    g.connect(ctx.destination);
    src.start(now);
  }

  window.PretlokAudio = {
    toggle() {
      if (enabled) { stopAmbience(); return false; }
      return startAmbience();
    },
    isEnabled() { return enabled; },
    playPageFlip
  };
})();
