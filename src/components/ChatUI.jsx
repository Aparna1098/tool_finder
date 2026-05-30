import React, { useEffect, useRef, useState } from "react";
import ResultCard from "./ResultCard";
import DebugPanel from "./DebugPanel";
import WelcomeBanner from "./WelcomeBanner";
import "./ChatUI.css";

// ─── MESSAGE BUBBLE ───────────────────────────────────────────────────────────

function Message({ msg }) {
  const isBot = msg.role === "bot";
  return (
    <div className={`message-row ${isBot ? "bot" : "user"}`}>
      {isBot && <div className="avatar">AI</div>}
      <div className={`bubble ${isBot ? "bot-bubble" : "user-bubble"}`}>
        {msg.text}
      </div>
    </div>
  );
}

// ─── TYPING INDICATOR ─────────────────────────────────────────────────────────
// Shown while the server is researching a dynamic category.

function TypingIndicator() {
  return (
    <div className="message-row bot">
      <div className="avatar">AI</div>
      <div className="bubble bot-bubble typing-indicator-bubble">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
      </div>
    </div>
  );
}

// ─── CATEGORY ENTRY ───────────────────────────────────────────────────────────
// Shown during the "category" phase. Accepts free-text (keyword detection)
// or a direct chip click.

function CategoryEntry({ categories, onTextSubmit, onCategorySelect }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim()) onTextSubmit(text.trim());
  };

  return (
    <div className="category-entry">
      <div className="category-input-row">
        <input
          className="category-input"
          type="text"
          placeholder="e.g. gym tracker, meeting notes, budgeting app…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          autoFocus
        />
        <button
          className="category-submit-btn"
          onClick={handleSubmit}
          disabled={!text.trim()}
          aria-label="Submit"
        >
          →
        </button>
      </div>
      <div className="category-chips-row">
        <span className="chips-label">Or pick a category:</span>
        <div className="chips-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className="category-chip"
              onClick={() => onCategorySelect(cat.id)}
            >
              <span className="chip-emoji">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── OPTION BUTTONS ───────────────────────────────────────────────────────────

function OptionButtons({ options, onSelect }) {
  return (
    <div className="options-row">
      {options.map((opt) => (
        <button
          key={opt.value}
          className="option-btn"
          onClick={() => onSelect(opt)}
        >
          <span className="option-label">{opt.label}</span>
          {opt.hint && <span className="option-hint">{opt.hint}</span>}
        </button>
      ))}
    </div>
  );
}

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────────

function ProgressBar({ current, total }) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;
  const remaining = total - current;
  return (
    <div className="progress-wrap">
      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress-label">
        {remaining > 0
          ? `${remaining} question${remaining !== 1 ? "s" : ""} left`
          : "Last one…"}
      </div>
    </div>
  );
}

// ─── MAIN CHAT UI ─────────────────────────────────────────────────────────────

export default function ChatUI({
  phase,
  messages,
  currentQuestion,
  onAnswer,
  result,
  questionsAnswered,
  totalQuestions,
  onRestart,
  debugMode,
  onToggleDebug,
  isResearching,
  // Category phase props
  categories,
  onCategoryTextSubmit,
  onCategorySelect,
  categoryLabel,
}) {
  const bottomRef = useRef(null);
  const debugPanelRef = useRef(null);

  // Scroll to bottom on new messages / new result
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, result]);

  // Scroll directly to the debug panel when it appears
  useEffect(() => {
    if (!debugMode || !result) return;
    const id = setTimeout(() => {
      debugPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => clearTimeout(id);
  }, [debugMode, result]);

  return (
    <div className="chat-container">
      {/* ── Welcome banner — brand + tagline strip ── */}
      <WelcomeBanner />

      {/* ── Header ── */}
      <header className="chat-header">
        <div className="header-left">
          <span className="header-title">Tool Finder</span>
          {categoryLabel ? (
            <span className="header-sub">{categoryLabel}</span>
          ) : (
            <span className="header-sub">Multi-category</span>
          )}
        </div>
        <div className="header-right">
          <button
            className={`debug-toggle ${debugMode ? "active" : ""}`}
            onClick={onToggleDebug}
            title="Show decision trace"
          >
            {debugMode ? "Debug ON" : "Debug"}
          </button>
          <button className="restart-btn" onClick={onRestart}>
            Restart
          </button>
        </div>
      </header>

      {/* ── Progress bar (questions phase only) ── */}
      {phase === "questions" && !result && currentQuestion && (
        <ProgressBar current={questionsAnswered} total={totalQuestions} />
      )}

      {/* ── Chat body ── */}
      <div className="chat-body">
        {messages.map((msg, i) => (
          <Message key={i} msg={msg} />
        ))}

        {/* Typing indicator while server researches a dynamic category */}
        {isResearching && <TypingIndicator />}

        {/* Category phase: text input + chip buttons (hidden while researching) */}
        {phase === "category" && !isResearching && (
          <CategoryEntry
            categories={categories}
            onTextSubmit={onCategoryTextSubmit}
            onCategorySelect={onCategorySelect}
          />
        )}

        {/* Result card */}
        {result && <ResultCard result={result} categoryLabel={categoryLabel} />}

        {/* Debug panel — visually separated from result card */}
        {result && debugMode && (
          <div ref={debugPanelRef} className="debug-panel-wrap">
            <div className="debug-panel-label">── Decision Trace ──</div>
            <DebugPanel debug={result.debug} />
          </div>
        )}

        {/* Answer buttons for the current question */}
        {phase === "questions" && currentQuestion && !result && (
          <OptionButtons options={currentQuestion.options} onSelect={onAnswer} />
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
