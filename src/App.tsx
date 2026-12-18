import { useState } from "react";
import type { NamingSystem } from "./notes";
import { IdentifyQuiz } from "./components/IdentifyQuiz";
import { PlaceQuiz } from "./components/PlaceQuiz";
import { ScalesQuiz } from "./components/ScalesQuiz";
import "./App.css";

type Mode = "identify" | "place" | "scales";

const MODES: { id: Mode; title: string; blurb: string }[] = [
  {
    id: "identify",
    title: "Name it",
    blurb: "See a note — pick its name",
  },
  {
    id: "place",
    title: "Place it",
    blurb: "Hear the name — tap the key",
  },
  {
    id: "scales",
    title: "Across scales",
    blurb: "Find the same note in a few scales",
  },
];

export default function App() {
  const [system, setSystem] = useState<NamingSystem>("american");
  const [mode, setMode] = useState<Mode>("identify");

  return (
    <div className="app">
      <div className="atmosphere" aria-hidden="true" />

      <header className="hero">
        <p className="brand">First Notes</p>
        <h1>Learn piano notes, one key at a time</h1>
        <p className="lede">
          Simple drills for beginners — switch naming whenever you like.
        </p>

        <div className="naming-toggle" role="group" aria-label="Note naming system">
          <button
            type="button"
            className={system === "american" ? "active" : ""}
            onClick={() => setSystem("american")}
          >
            American
            <span>C D E F G A B</span>
          </button>
          <button
            type="button"
            className={system === "european" ? "active" : ""}
            onClick={() => setSystem("european")}
          >
            European
            <span>Do Re Mi Fa Sol La Si</span>
          </button>
        </div>
      </header>

      <nav className="mode-nav" aria-label="Practice modes">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`mode-tab ${mode === m.id ? "active" : ""}`}
            onClick={() => setMode(m.id)}
          >
            <strong>{m.title}</strong>
            <span>{m.blurb}</span>
          </button>
        ))}
      </nav>

      <main className="panel">
        {mode === "identify" && <IdentifyQuiz system={system} />}
        {mode === "place" && <PlaceQuiz system={system} />}
        {mode === "scales" && <ScalesQuiz system={system} />}
      </main>

      <footer className="foot">
        White keys only · middle octave · no sharps or flats yet
      </footer>
    </div>
  );
}
