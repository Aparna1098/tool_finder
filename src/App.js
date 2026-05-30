import React, { useState, useCallback, useMemo } from "react";
import { getCategoryConfig, ALL_CATEGORIES } from "./data/categoryRegistry";
import { detectCategory } from "./data/categoryDetector";
import { buildCategoryConfig } from "./data/dynamicCategoryBuilder";
import { runDecisionEngine, checkEarlyExit } from "./logic/decisionEngine";
import ChatUI from "./components/ChatUI";
import "./App.css";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const INTRO_MESSAGES = [
  {
    role: "bot",
    text: "Hi! I'll help you find the right tool for what you need — quickly and with clear reasoning.",
  },
  {
    role: "bot",
    text: "What are you trying to find the right tool for?",
  },
];

// ─── QUESTION ELIGIBILITY ─────────────────────────────────────────────────────

function getEligibleQuestions(questions, answers) {
  return questions.filter((q) => (q.condition ? q.condition(answers) : true));
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  // Phase: "category" → user picks a category | "questions" → Q&A flow
  const [phase, setPhase] = useState("category");
  const [categoryConfig, setCategoryConfig] = useState(null);

  // Q&A state
  const [answers, setAnswers] = useState({});
  const [messages, setMessages] = useState([...INTRO_MESSAGES]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [result, setResult] = useState(null);
  const [debugMode, setDebugMode] = useState(false);

  // Research state (for dynamic / unknown categories)
  const [isResearching, setIsResearching] = useState(false);

  // Eligible questions recomputed after each answer (supports conditional skipping)
  const eligibleQuestions = useMemo(
    () => (categoryConfig ? getEligibleQuestions(categoryConfig.questions, answers) : []),
    [categoryConfig, answers]
  );

  const currentQuestion =
    phase === "questions" && !result ? eligibleQuestions[questionIndex] ?? null : null;

  // ── Start question flow with a resolved config ────────────────────────────────

  const startQuestions = useCallback((config, extraMessages = []) => {
    const initialAnswers = Object.fromEntries(
      config.questions.map((q) => [q.variable, null])
    );
    setCategoryConfig(config);
    setAnswers(initialAnswers);
    setQuestionIndex(0);
    setPhase("questions");
    setMessages((prev) => [
      ...prev,
      ...extraMessages,
      { role: "bot", text: config.intro },
      { role: "bot", text: config.questions[0].text },
    ]);
  }, []);

  // ── Static category selection (from chips or keyword match) ───────────────────

  const handleCategorySelect = useCallback(
    (categoryId, userText) => {
      const config = getCategoryConfig(categoryId);
      if (!config) return;
      startQuestions(config, userText ? [{ role: "user", text: userText }] : []);
    },
    [startQuestions]
  );

  // ── Dynamic category research (unknown category typed by user) ────────────────

  const handleCategoryTextSubmit = useCallback(
    async (text) => {
      // 1. Try keyword detection first (instant, no API call)
      const detected = detectCategory(text);
      if (detected) {
        handleCategorySelect(detected, text);
        return;
      }

      // 2. Unknown category — research it via the server → Claude
      setMessages((prev) => [
        ...prev,
        { role: "user", text },
        { role: "bot", text: `Researching "${text}" tools for you…`, isResearching: true },
      ]);
      setIsResearching(true);

      try {
        const response = await fetch("/api/research-category", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: text }),
        });

        const data = await response.json();
        if (!data.success) throw new Error(data.error);

        const config = buildCategoryConfig(data.category);
        setIsResearching(false);
        startQuestions(config);
      } catch (err) {
        console.error("[app] Research failed:", err.message);
        setIsResearching(false);
        setMessages((prev) => [
          ...prev.filter((m) => !m.isResearching),
          {
            role: "bot",
            text:
              err.message.includes("API key")
                ? "The research server isn't configured yet. Add your ANTHROPIC_API_KEY to .env and run `npm run dev`."
                : "I wasn't able to research that category right now. Pick one from the list below or try a different description.",
          },
        ]);
      }
    },
    [handleCategorySelect, startQuestions]
  );

  // ── Shared result trigger ─────────────────────────────────────────────────────

  const triggerResult = useCallback(
    (finalAnswers, currentMessages) => {
      const engineResult = runDecisionEngine(finalAnswers, categoryConfig);

      console.group("🧠 Decision Engine — Full Trace");
      console.log("Category:", categoryConfig.label);
      console.log("User Inputs:", engineResult.debug.userAnswers);
      console.log("Eliminated:", engineResult.debug.eliminated.map((e) => `${e.tool.name}: ${e.reason}`));
      console.log("Scores:", engineResult.debug.scores);
      console.log("Scoring Log:");
      engineResult.debug.scoringLog.forEach((line) => console.log(" ›", line));
      console.groupEnd();

      setMessages([
        ...currentMessages,
        {
          role: "bot",
          text: engineResult.best
            ? "Based on your answers, here's what I'd recommend:"
            : "Your requirements are quite specific — here's what I found:",
        },
      ]);
      setResult(engineResult);
    },
    [categoryConfig]
  );

  // ── Answer handler ────────────────────────────────────────────────────────────

  const handleAnswer = useCallback(
    (option) => {
      const question = eligibleQuestions[questionIndex];
      if (!question) return;

      const updatedAnswers = { ...answers, [question.variable]: option.value };
      setAnswers(updatedAnswers);

      const nextMessages = [...messages, { role: "user", text: option.label }];
      const nextIndex = questionIndex + 1;
      const nextEligible = getEligibleQuestions(categoryConfig.questions, updatedAnswers);

      if (nextIndex < nextEligible.length) {
        // Check if the score gap is already decisive enough to skip remaining questions
        const exitEarly = checkEarlyExit(updatedAnswers, categoryConfig, nextIndex);
        if (exitEarly) {
          triggerResult(updatedAnswers, nextMessages);
          return;
        }
        setMessages([...nextMessages, { role: "bot", text: nextEligible[nextIndex].text }]);
        setQuestionIndex(nextIndex);
      } else {
        triggerResult(updatedAnswers, nextMessages);
      }
    },
    [answers, messages, questionIndex, eligibleQuestions, categoryConfig, triggerResult]
  );

  // ── Restart ───────────────────────────────────────────────────────────────────

  const handleRestart = useCallback(() => {
    setPhase("category");
    setCategoryConfig(null);
    setAnswers({});
    setMessages([...INTRO_MESSAGES]);
    setQuestionIndex(0);
    setResult(null);
    setIsResearching(false);
  }, []);

  return (
    <ChatUI
      phase={phase}
      messages={messages}
      currentQuestion={currentQuestion}
      onAnswer={handleAnswer}
      result={result}
      questionsAnswered={questionIndex}
      totalQuestions={eligibleQuestions.length}
      onRestart={handleRestart}
      debugMode={debugMode}
      onToggleDebug={() => setDebugMode((d) => !d)}
      isResearching={isResearching}
      categories={ALL_CATEGORIES}
      onCategoryTextSubmit={handleCategoryTextSubmit}
      onCategorySelect={(id) => handleCategorySelect(id)}
      categoryLabel={categoryConfig?.label ?? null}
    />
  );
}
