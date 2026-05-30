import React, { useState } from "react";
import "./DebugPanel.css";

// ─── DEBUG PANEL ──────────────────────────────────────────────────────────────
//
// Shows the full decision trace: inputs, eliminated tools, scores, scoring log.
// Renders only when debug mode is enabled. Receives result.debug from the engine.

export default function DebugPanel({ debug }) {
  const [tab, setTab] = useState("inputs");

  if (!debug) return null;

  const tabs = ["inputs", "eliminated", "scores", "log"];

  return (
    <div className="debug-panel">
      <div className="debug-header">
        <span className="debug-title">Debug Mode</span>
        <span className="debug-subtitle">Full decision trace</span>
      </div>

      <div className="debug-tabs">
        {tabs.map((t) => (
          <button
            key={t}
            className={`debug-tab ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {TAB_LABELS[t]}
          </button>
        ))}
      </div>

      <div className="debug-body">
        {tab === "inputs" && <InputsTab answers={debug.userAnswers} />}
        {tab === "eliminated" && <EliminatedTab eliminated={debug.eliminated} />}
        {tab === "scores" && <ScoresTab ranked={debug.rankedNames} />}
        {tab === "log" && <LogTab log={debug.scoringLog} />}
      </div>
    </div>
  );
}

// ─── TABS ─────────────────────────────────────────────────────────────────────

const TAB_LABELS = {
  inputs: "User Inputs",
  eliminated: "Eliminated",
  scores: "Scores",
  log: "Scoring Log",
};

function InputsTab({ answers }) {
  const filtered = Object.fromEntries(
    Object.entries(answers).filter(([, v]) => v !== null && v !== undefined)
  );
  return (
    <div className="debug-section">
      <div className="debug-section-title">Collected Variables</div>
      <pre className="debug-pre">{JSON.stringify(filtered, null, 2)}</pre>
    </div>
  );
}

function EliminatedTab({ eliminated }) {
  if (!eliminated.length) {
    return (
      <div className="debug-section">
        <p className="debug-empty">No tools were eliminated by hard constraints.</p>
      </div>
    );
  }
  return (
    <div className="debug-section">
      <div className="debug-section-title">Hard Constraint Eliminations</div>
      {eliminated.map((e, i) => (
        <div key={i} className="debug-eliminated-item">
          <span className="debug-tool-name">{e.tool.name}</span>
          <span className="debug-constraint-id">[{e.constraintId}]</span>
          <p className="debug-reason">{e.reason}</p>
        </div>
      ))}
    </div>
  );
}

function ScoresTab({ ranked }) {
  if (!ranked.length) {
    return (
      <div className="debug-section">
        <p className="debug-empty">No tools scored (all eliminated).</p>
      </div>
    );
  }
  const max = ranked[0]?.score || 1;
  return (
    <div className="debug-section">
      <div className="debug-section-title">Tool Scores (ranked)</div>
      {ranked.map((t, i) => (
        <div key={i} className="debug-score-row">
          <div className="debug-score-meta">
            <span className="debug-score-rank">#{i + 1}</span>
            <span className="debug-score-name">{t.name}</span>
            <span className="debug-score-value">{t.score}</span>
          </div>
          <div className="debug-score-bar-bg">
            <div
              className="debug-score-bar-fill"
              style={{ width: `${Math.max(0, (t.score / max) * 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function LogTab({ log }) {
  if (!log.length) {
    return (
      <div className="debug-section">
        <p className="debug-empty">No scoring events recorded.</p>
      </div>
    );
  }
  return (
    <div className="debug-section">
      <div className="debug-section-title">Scoring Event Log ({log.length} events)</div>
      <ul className="debug-log">
        {log.map((line, i) => (
          <li key={i} className={getLogLineClass(line)}>
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}

function getLogLineClass(line) {
  if (line.includes(" +")) return "log-positive";
  if (line.includes(" -")) return "log-negative";
  return "log-neutral";
}
