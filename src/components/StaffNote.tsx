import type { PitchClass } from "../notes";
import { STAFF_Y } from "../notes";

type Props = {
  pitch: PitchClass;
  /** When true, hide the note head (blank staff for "place" prompts). */
  hideNote?: boolean;
};

/** Compact treble-clef staff with one note (beginner octave C4–B4). */
export function StaffNote({ pitch, hideNote = false }: Props) {
  const y = STAFF_Y[pitch];
  // Staff lines at y = 1,2,3,4,5 in a 0–6 viewBox height space
  const lineYs = [1, 2, 3, 4, 5];
  const noteY = y;
  const needsLedger = pitch === "C";

  return (
    <svg
      className="staff"
      viewBox="0 0 160 90"
      role="img"
      aria-label={hideNote ? "Empty music staff" : `Note on staff`}
    >
      {/* Treble clef (simplified glyph) */}
      <text x="8" y="58" className="clef">
        𝄞
      </text>

      {lineYs.map((ly) => (
        <line
          key={ly}
          x1="36"
          x2="150"
          y1={10 + ly * 12}
          y2={10 + ly * 12}
          className="staff-line"
        />
      ))}

      {needsLedger && !hideNote && (
        <line
          x1="88"
          x2="122"
          y1={10 + 5 * 12}
          y2={10 + 5 * 12}
          className="staff-line ledger"
        />
      )}

      {!hideNote && (
        <ellipse
          cx="105"
          cy={10 + noteY * 12}
          rx="11"
          ry="8"
          className="note-head"
          transform={`rotate(-18 105 ${10 + noteY * 12})`}
        />
      )}
    </svg>
  );
}
