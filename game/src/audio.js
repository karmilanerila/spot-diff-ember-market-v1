// Procedural WebAudio sounds: no audio files, every tone is synthesized.

let audioContext = null;
let soundEnabled = true;

export function setSoundEnabled(enabled) {
  soundEnabled = enabled;
  return soundEnabled;
}

export function isSoundEnabled() {
  return soundEnabled;
}

function ensureAudioContext() {
  if (!audioContext) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioContext = new Factory();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function playTone(frequency, startOffset, duration, type, volume) {
  if (!soundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const start = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

export function playFoundChime(combo) {
  const base = 660 + Math.min(combo, 8) * 45;
  playTone(base, 0, 0.16, 'sine', 0.16);
  playTone(base * 1.5, 0.07, 0.22, 'sine', 0.14);
  playTone(base * 2, 0.14, 0.28, 'triangle', 0.1);
}

export function playWrongBuzz() {
  playTone(150, 0, 0.2, 'sawtooth', 0.07);
  playTone(112, 0.03, 0.24, 'sawtooth', 0.06);
}

export function playHintSparkle() {
  playTone(1180, 0, 0.12, 'sine', 0.1);
  playTone(1560, 0.08, 0.16, 'sine', 0.09);
  playTone(2090, 0.16, 0.2, 'sine', 0.07);
}

export function playWinFanfare() {
  [523, 659, 784, 1046, 784, 1046, 1318].forEach((note, i) => {
    playTone(note, i * 0.11, 0.34, 'triangle', 0.14);
  });
}

export function playTickWarning() {
  playTone(980, 0, 0.07, 'square', 0.045);
}

export function playLevelStart() {
  playTone(392, 0, 0.14, 'triangle', 0.1);
  playTone(587, 0.09, 0.18, 'triangle', 0.1);
}

export function playClick() {
  playTone(440, 0, 0.06, 'triangle', 0.06);
}
