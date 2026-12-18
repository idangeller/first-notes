import { useMemo, useState } from "react";
import {
  displayName,
  midiForPitch,
  pickRandom,
  scalesContaining,
  shuffle,
  type NamingSystem,
  type PitchClass,
  type ScaleLadder,
  PITCH_CLASSES,
} from "../notes";
import { playMidi } from "../audio";

type Props = {
  system: NamingSystem;
};

type Round = {
  pitch: PitchClass;
  scales: ScaleLadder[];
};

function newRound(): Round {
  const pitch = pickRandom(PITCH_CLASSES);
  const scales = shuffle(scalesContaining(pitch)).slice(0, 3);
  return { pitch, scales };
}

export function ScalesQuiz({ system }: Props) {
  const [round, setRound] = useState<Round>(() => newRound());
  const [answers, setAnswers] = useState<Record<string, PitchClass | null>>({});
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);

  const name = useMemo(
    () => displayName(round.pitch, system),
    [round.pitch, system],
  );

  const allAnswered = round.scales.every((s) => answers[s.id]);

  function pick(scaleId: string, choice: PitchClass) {
    if (revealed) return;
    setAnswers((prev) => ({ ...prev, [scaleId]: choice }));
    playMidi(midiForPitch(choice));
  }

  function check() {
    if (!allAnswered || revealed) return;
    const correctCount = round.scales.filter(
      (s) => answers[s.id] === round.pitch,
    ).length;
    setScore((s) => s + correctCount);
    setRevealed(true);
  }

  function next() {
    setRound(newRound());
    setAnswers({});
    setRevealed(false);
  }

  return (
    <div className="quiz">
      <header className="quiz-head">
        <h2>Same note, different scales</h2>
        <p className="hint">
          Find <span className="target-name">{name}</span> in each scale.
          The name stays the same — only its step number changes.
        </p>
        <p className="streak" aria-live="polite">
          Points: {score}
        </p>
      </header>

      <div className="prompt-stage">
        <div className="target-card">
          <span className="target-eyebrow">Looking for</span>
          <span className="target-big">{name}</span>
          <button
            type="button"
            className="ghost-btn"
            onClick={() => playMidi(midiForPitch(round.pitch))}
          >
            Hear {name}
          </button>
        </div>
      </div>

      <div className="scale-list">
        {round.scales.map((scale) => {
          const chosen = answers[scale.id] ?? null;
          return (
            <section key={scale.id} className="scale-row">
              <h3>
                {scale.title}
                <span className="scale-sub"> — {scale.subtitle}</span>
              </h3>
              <div className="degree-row">
                {scale.degrees.map((deg, i) => {
                  let cls = "degree";
                  if (revealed) {
                    if (deg === round.pitch) cls += " is-correct";
                    else if (chosen === deg) cls += " is-wrong";
                  } else if (chosen === deg) {
                    cls += " is-picked";
                  }
                  return (
                    <button
                      key={`${scale.id}-${deg}-${i}`}
                      type="button"
                      className={cls}
                      disabled={revealed}
                      onClick={() => pick(scale.id, deg)}
                      aria-label={`Step ${i + 1}: ${displayName(deg, system)}`}
                    >
                      <span className="deg-num">{i + 1}</span>
                      <span className="deg-name">{displayName(deg, system)}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <div className="actions">
        {!revealed ? (
          <button
            type="button"
            className="primary-btn"
            disabled={!allAnswered}
            onClick={check}
          >
            Check answers
          </button>
        ) : (
          <div className="feedback ok" role="status">
            <p>
              {round.scales.every((s) => answers[s.id] === round.pitch)
                ? `Perfect — ${name} in every scale.`
                : `Green marks show where ${name} sits. Try another round.`}
            </p>
            <button type="button" className="primary-btn" onClick={next}>
              Next round
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
