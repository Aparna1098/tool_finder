import React, { useState } from "react";
import "./ResultCard.css";

// ─── RESULT CARD ──────────────────────────────────────────────────────────────
//
// Displays the final recommendation. Receives a `result` object from the
// decision engine and a `reasoning` object from the reasoning engine.

export default function ResultCard({ result, categoryLabel }) {
  const [showEliminated, setShowEliminated] = useState(false);
  const { best, reasoning } = result;

  if (!best) {
    return (
      <div className="result-card no-result">
        <div className="result-no-match-title">No tools matched your requirements</div>
        <p className="result-no-match-body">{reasoning.bestFitExplanation}</p>
        {reasoning.uncertaintyNote && (
          <div className="result-uncertainty">{reasoning.uncertaintyNote}</div>
        )}
        <div className="result-eliminated-section">
          <div className="result-sub-heading">Why tools were ruled out:</div>
          {reasoning.eliminatedSummaries.map((e, i) => (
            <div key={i} className="eliminated-item">
              <span className="eliminated-name">{e.name}</span>
              <span className="eliminated-reason">{e.reason}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="result-card">
      {/* ── Category label ── */}
      {categoryLabel && (
        <div className="result-category-label">Category: {categoryLabel}</div>
      )}

      {/* ── Opening context ── */}
      <div className="result-opening">{reasoning.opening}</div>

      {/* ── Best fit ── */}
      <div className="result-section best-section">
        <div className="result-badge best-badge">Best Fit</div>
        <h2 className="result-tool-name">{best.name}</h2>
        <p className="result-tagline">{best.tagline}</p>

        <p className="result-explanation">{reasoning.bestFitExplanation}</p>

        {reasoning.uncertaintyNote && (
          <div className="result-uncertainty">{reasoning.uncertaintyNote}</div>
        )}

        <div className="result-sub-heading">Why this fits you</div>
        <ul className="result-bullets why-bullets">
          {reasoning.whyBullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>

        <div className="result-sub-heading">Strengths</div>
        <ul className="result-bullets strength-bullets">
          {best.strengths.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>

        {reasoning.tradeoffSummary.length > 0 && (
          <>
            <div className="result-sub-heading">Tradeoffs to know</div>
            <ul className="result-bullets tradeoff-bullets">
              {reasoning.tradeoffSummary.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </>
        )}
      </div>

      {/* ── Alternative ── */}
      {reasoning.alternativeReasoning && (
        <div className="result-section alt-section">
          <div className="result-badge alt-badge">Alternative</div>
          <h3 className="result-tool-name alt-name">{reasoning.alternativeReasoning.name}</h3>
          <p className="result-tagline">{reasoning.alternativeReasoning.tagline}</p>

          <p className="result-when">{reasoning.alternativeReasoning.when}</p>

          <ul className="result-bullets alt-bullets">
            {reasoning.alternativeReasoning.strengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {/* ── Ruled out ── */}
      {reasoning.eliminatedSummaries.length > 0 && (
        <div className="result-section eliminated-section">
          <button
            className="eliminated-toggle"
            onClick={() => setShowEliminated((v) => !v)}
          >
            {showEliminated ? "▾" : "▸"} Why {reasoning.eliminatedSummaries.length} tool{reasoning.eliminatedSummaries.length !== 1 ? "s were" : " was"} ruled out
          </button>
          {showEliminated && (
            <div className="eliminated-list">
              {reasoning.eliminatedSummaries.map((e, i) => (
                <div key={i} className="eliminated-item">
                  <span className="eliminated-name">{e.name}</span>
                  <span className="eliminated-reason">{e.reason}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
