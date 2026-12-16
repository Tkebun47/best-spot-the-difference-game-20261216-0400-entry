// Procedural WebAudio sounds for STASIUN KECIL: DUA PAGI — no audio files.
// A soft pentatonic chime climbs with each find in a row; wrong clicks get a
// low wooden thud; finishing a round plays a little station-bell arpeggio.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type, gainPeak) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(gainPeak, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0];

export function playFind(combo) {
  const note = PENTA[Math.min(combo, PENTA.length - 1)];
  tone(note, 0, 0.55, 'sine', 0.22);
  tone(note * 2, 0, 0.3, 'sine', 0.07);
  tone(note * 1.5, 0.07, 0.4, 'triangle', 0.08);
}

export function playWrong() {
  tone(146.83, 0, 0.22, 'triangle', 0.18);
  tone(110, 0.02, 0.26, 'sine', 0.16);
}

export function playHint() {
  tone(1567.98, 0, 0.35, 'sine', 0.1);
  tone(2093.0, 0.12, 0.4, 'sine', 0.08);
}

export function playClick() {
  tone(740, 0, 0.09, 'triangle', 0.07);
}

export function playRoundClear(stars) {
  const base = [523.25, 659.25, 783.99, 1046.5];
  base.forEach((f, i) => tone(f, i * 0.13, 0.7, 'sine', 0.18));
  if (stars >= 3) tone(1318.51, 0.56, 0.9, 'sine', 0.16);
  tone(261.63, 0, 1.0, 'triangle', 0.08);
}

export function playFinale() {
  const seq = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 880.0, 1046.5, 1318.51];
  seq.forEach((f, i) => tone(f, i * 0.16, 0.8, 'sine', 0.17));
  tone(196, 0, 1.6, 'triangle', 0.09);
  tone(261.63, 0.32, 1.4, 'triangle', 0.08);
}

export function playTick() {
  tone(1174.66, 0, 0.07, 'square', 0.035);
}
