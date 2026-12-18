let ctx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

/** Soft sine piano-ish tone for beginner feedback. */
export function playMidi(midi: number, duration = 0.45): void {
  try {
    const audio = getCtx();
    if (audio.state === "suspended") void audio.resume();

    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Audio may be blocked until user gesture; ignore.
  }
}
