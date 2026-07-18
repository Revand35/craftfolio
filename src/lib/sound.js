// Small synthesized sound-effect engine built on the Web Audio API.
// No external audio files — everything here is generated at runtime, which
// keeps bundle size at zero and sidesteps any asset-licensing concerns.

let ctx;
let noiseBuffer;
let enabled = true;

export function setAudioEnabled(value) {
  enabled = value;
}

function getContext() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function getNoiseBuffer(context) {
  if (!noiseBuffer) {
    const length = context.sampleRate; // 1 second, sliced per-use via stop()
    noiseBuffer = context.createBuffer(1, length, context.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  }
  return noiseBuffer;
}

function noiseBurst(context, { duration, filterFreq, filterType = "bandpass", gain = 0.3 }) {
  const source = context.createBufferSource();
  source.buffer = getNoiseBuffer(context);

  const filter = context.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.value = filterFreq;

  const gainNode = context.createGain();
  const now = context.currentTime;
  gainNode.gain.setValueAtTime(gain, now);
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

  source.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(context.destination);

  source.start(now);
  source.stop(now + duration + 0.02);
}

function tone(context, { freqStart, freqEnd = freqStart, duration, type = "sine", gain = 0.25 }) {
  const osc = context.createOscillator();
  osc.type = type;
  const now = context.currentTime;
  osc.frequency.setValueAtTime(freqStart, now);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 1), now + duration);
  }

  const gainNode = context.createGain();
  gainNode.gain.setValueAtTime(gain, now);
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gainNode);
  gainNode.connect(context.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function safely(fn) {
  if (!enabled) return;
  try {
    fn();
  } catch {
    // Autoplay policies / unsupported browsers — fail silently, sound is decorative.
  }
}

export function playSwordSwing() {
  safely(() => {
    const context = getContext();
    if (!context) return;
    noiseBurst(context, { duration: 0.14, filterFreq: 2600, gain: 0.18 });
  });
}

export function playBlockBreak() {
  safely(() => {
    const context = getContext();
    if (!context) return;
    noiseBurst(context, { duration: 0.12, filterFreq: 850, filterType: "lowpass", gain: 0.22 });
  });
}

export function playExplosion() {
  safely(() => {
    const context = getContext();
    if (!context) return;
    noiseBurst(context, { duration: 0.5, filterFreq: 500, filterType: "lowpass", gain: 0.32 });
    tone(context, { freqStart: 95, freqEnd: 32, duration: 0.4, gain: 0.3 });
  });
}

export function playVillagerHmm() {
  safely(() => {
    const context = getContext();
    if (!context) return;
    const now = context.currentTime;
    [0, 0.2].forEach((offset, i) => {
      const osc = context.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(205 - i * 12, now + offset);
      osc.frequency.exponentialRampToValueAtTime(148, now + offset + 0.15);

      const gainNode = context.createGain();
      gainNode.gain.setValueAtTime(0.0001, now + offset);
      gainNode.gain.exponentialRampToValueAtTime(0.2, now + offset + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.17);

      osc.connect(gainNode);
      gainNode.connect(context.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.2);
    });
  });
}

export function playPop() {
  safely(() => {
    const context = getContext();
    if (!context) return;
    tone(context, { freqStart: 440, freqEnd: 660, duration: 0.12, type: "square", gain: 0.15 });
  });
}
