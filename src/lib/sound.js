let ctx = null;

function getContext() {
  if (typeof window === "undefined") return null;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  if (!ctx) ctx = new AudioCtor();
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq, start, duration, type = "sine", peak = 0.035) {
  const audio = getContext();
  if (!audio) return;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const t0 = audio.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.03);
}

/** Short confirmation chime when sound is switched on. */
export function playChime() {
  tone(523.25, 0, 0.16, "sine", 0.04);
  tone(783.99, 0.08, 0.24, "sine", 0.032);
}

/** Soft UI tick for buttons and links when sound is enabled. */
export function playTick() {
  tone(740, 0, 0.035, "triangle", 0.018);
}
