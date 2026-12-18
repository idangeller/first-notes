import { midiForPitch, type PitchClass, PITCH_CLASSES } from "../notes";
import { playMidi } from "../audio";

type Props = {
  octave?: number;
  highlighted?: PitchClass | null;
  correct?: PitchClass | null;
  wrong?: PitchClass | null;
  disabled?: boolean;
  onSelect?: (pitch: PitchClass) => void;
  showLabels?: boolean;
  labelFor?: (pitch: PitchClass) => string;
};

export function PianoKeyboard({
  octave = 4,
  highlighted = null,
  correct = null,
  wrong = null,
  disabled = false,
  onSelect,
  showLabels = false,
  labelFor,
}: Props) {
  return (
    <div className="keyboard" role="group" aria-label="Piano keys">
      {PITCH_CLASSES.map((pitch) => {
        const state =
          correct === pitch
            ? "correct"
            : wrong === pitch
              ? "wrong"
              : highlighted === pitch
                ? "lit"
                : "";
        return (
          <button
            key={pitch}
            type="button"
            className={`key white ${state}`}
            disabled={disabled}
            onClick={() => {
              playMidi(midiForPitch(pitch, octave));
              onSelect?.(pitch);
            }}
          >
            {showLabels && (
              <span className="key-label">{labelFor?.(pitch) ?? pitch}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
