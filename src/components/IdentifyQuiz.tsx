import { useMemo, useState } from "react";
import {
  displayName,
  midiForPitch,
  pickRandom,
  shuffle,
  wrongChoices,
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

type Round = {
  pitch: PitchClass;
  showOn: "staff" | "keyboard";
  options: PitchClass[];
};

function newRound(): Round {
  const pitch = pickRandom(PITCH_CLASSES);
  return {
    pitch,
    showOn: Math.random() < 0.5 ? "staff" : "keyboard",
    options: shuffle([pitch, ...wrongChoices(pitch, 3)]),
  };
}

export function IdentifyQuiz({ system }: Props) {
  const [round, setRound] = useState<Round>(() => newRound());
  const [picked, setPicked] = useState<PitchClass | null>(null);
  const [streak, setStreak] = useState(0);

  const label = useMemo(
    () => (p: PitchClass) => displayName(p, system),
    [system],
  );

  const answered = picked !== null;
  const isCorrect = picked === round.pitch;

  function choose(option: PitchClass) {
    if (answered) return;
    setPicked(option);
    playMidi(midiForPitch(option));
    setStreak((s) => (option === round.pitch ? s + 1 : 0));
  }

  function next() {
    setPicked(null);
    setRound(newRound());
  }

  return (
    <div className="quiz">
      <header className="quiz-head">
        <h2>Which note is this?</h2>
        <p className="hint">Look at the {round.showOn === "staff" ? "staff" : "highlighted key"}, then tap the name.</p>
        <p className="streak" aria-live="polite">
          Streak: {streak}
        </p>
      </header>

      <div className="prompt-stage">
        {round.showOn === "staff" ? (
          <StaffNote pitch={round.pitch} />
        ) : (
          <PianoKeyboard highlighted={round.pitch} disabled showLabels={false} />
        )}
        {round.showOn === "staff" && (
          <button
            type="button"
            className="ghost-btn"
            onClick={() => playMidi(midiForPitch(round.pitch))}
          >
            Hear it
          </button>
        )}
      </div>

      <div className="choice-grid">
        {round.options.map((opt) => {
          let cls = "choice";
          if (answered) {
            if (opt === round.pitch) cls += " is-correct";
            else if (opt === picked) cls += " is-wrong";
          }
          return (
            <button
              key={opt}
              type="button"
              className={cls}
              disabled={answered}
              onClick={() => choose(opt)}
            >
              {label(opt)}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className={`feedback ${isCorrect ? "ok" : "no"}`} role="status">
          {isCorrect ? (
            <p>Nice — that is {label(round.pitch)}.</p>
          ) : (
            <p>
              Almost. It was <strong>{label(round.pitch)}</strong>.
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
