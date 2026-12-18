/** White-key pitch classes for beginner drills (no sharps/flats). */
export const PITCH_CLASSES = ["C", "D", "E", "F", "G", "A", "B"] as const;
export type PitchClass = (typeof PITCH_CLASSES)[number];

export type NamingSystem = "american" | "european";

export const EUROPEAN_NAMES: Record<PitchClass, string> = {
  C: "Do",
  D: "Re",
  E: "Mi",
  F: "Fa",
  G: "Sol",
  A: "La",
  B: "Si",
};

export function displayName(pitch: PitchClass, system: NamingSystem): string {
  return system === "american" ? pitch : EUROPEAN_NAMES[pitch];
}

/** MIDI note number for octave 4 white keys (middle C = 60). */
export const MIDI_C4 = 60;

export function midiForPitch(pitch: PitchClass, octave = 4): number {
  const offset = PITCH_CLASSES.indexOf(pitch);
  return MIDI_C4 + [0, 2, 4, 5, 7, 9, 11][offset]! + (octave - 4) * 12;
}

/** Staff positions for treble clef: C4 = ledger below, through B4. */
export const STAFF_Y: Record<PitchClass, number> = {
  C: 5,
  D: 4.5,
  E: 4,
  F: 3.5,
  G: 3,
  A: 2.5,
  B: 2,
};

export type ScaleLadder = {
  id: string;
  /** Short title shown to the learner */
  title: string;
  /** Extra help under the title */
  subtitle: string;
  degrees: PitchClass[];
};

/**
 * Only white-key patterns — honest for beginners (no fake “G major” without F#).
 * C major + A minor + the same notes starting on D.
 */
export const BEGINNER_SCALES: ScaleLadder[] = [
  {
    id: "c-major",
    title: "C major",
    subtitle: "Do–Re–Mi scale from C",
    degrees: ["C", "D", "E", "F", "G", "A", "B"],
  },
  {
    id: "a-minor",
    title: "A minor",
    subtitle: "Same white keys, starting on A",
    degrees: ["A", "B", "C", "D", "E", "F", "G"],
  },
  {
    id: "d-white",
    title: "From D",
    subtitle: "White keys from D to D",
    degrees: ["D", "E", "F", "G", "A", "B", "C"],
  },
];

export function scalesContaining(pitch: PitchClass): ScaleLadder[] {
  return BEGINNER_SCALES.filter((s) => s.degrees.includes(pitch));
}

export function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]!;
}

export function wrongChoices(correct: PitchClass, count = 3): PitchClass[] {
  return shuffle(PITCH_CLASSES.filter((p) => p !== correct)).slice(0, count);
}
