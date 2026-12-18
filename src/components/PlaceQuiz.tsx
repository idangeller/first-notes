import { useMemo, useState } from "react";
import {
  displayName,
  midiForPitch,
  pickRandom,
  type NamingSystem,
  type PitchClass,
  PITCH_CLASSES,
} from "../notes";
import { playMidi } from "../audio";
import { PianoKeyboard } from "./PianoKeyboard";
import { StaffNote } from "./StaffNote";

type Props = {
  system: NamingSystem;
};

export function PlaceQuiz({ system }: Props) {
  const [target, setTarget] = useState<PitchClass>(() => pickRandom(PITCH_CLASSES));
  const [picked, setPicked] = useState<PitchClass | null>(null);
  const [streak, setStreak] = useState(0);
  const [showStaffHint, setShowStaffHint] = useState(false);

  const name = useMemo(() => displayName(target, system), [target, system]);
  const answered = picked !== null;
  const isCorrect = picked === target;

  function onSelect(pitch: PitchClass) {
    if (answered) return;
    setPicked(pitch);
    setStreak((s) => (pitch === target ? s + 1 : 0));
  }

  function next() {
    setPicked(null);
    setShowStaffHint(false);
    setTarget(pickRandom(PITCH_CLASSES));
  }

  return (
    <div className="quiz">
      <header className="quiz-head">
        <h2>Put the note in the right place</h2>
        <p className="hint">
          Tap the key for <span className="target-name">{name}</span>
        </p>
        <p className="streak" aria-live="polite">
          Streak: {streak}
        </p>
      </header>

      <div className="prompt-stage stack">
        <div className="target-card" aria-live="polite">
          <span className="target-eyebrow">Find</span>
          <span className="target-big">{name}</span>
        </div>
        <button
          type="button"
          className="ghost-btn"
          onClick={() => {
            setShowStaffHint((v) => !v);
            if (!showStaffHint) playMidi(midiForPitch(target));
          }}
        >
          {showStaffHint ? "Hide staff hint" : "Show on staff + hear"}
        </button>
        {showStaffHint && <StaffNote pitch={target} />}
      </div>

      <PianoKeyboard
        onSelect={onSelect}
        disabled={answered}
        correct={answered && isCorrect ? picked : answered ? target : null}
        wrong={answered && !isCorrect ? picked : null}
        showLabels={answered}
        labelFor={(p) => displayName(p, system)}
      />

      {answered && (
        <div className={`feedback ${isCorrect ? "ok" : "no"}`} role="status">
          {isCorrect ? (
            <p>Yes — {name} is right there.</p>
          ) : (
            <p>
              That key was {displayName(picked!, system)}. {name} is highlighted in green.
            </p>
          )}
          <button type="button" className="primary-btn" onClick={next}>
            Next note
          </button>
        </div>
      )}
    </div>
  );
}
