// ─── DECISION ENGINE ──────────────────────────────────────────────────────────
//
// Orchestrates the full decision pipeline for any category:
//   1. Apply hard constraints → eliminate disqualified tools
//   2. Score remaining tools (weighted)
//   3. Rank by score
//   4. Generate reasoning (human-readable explanations)
//   5. Return structured result for UI and debug display
//
// Category-specific data (tools, weights, constraints, rules) is passed in
// via categoryConfig — this file contains zero hardcoded domain logic.

import { scoreTools } from "./scoringEngine";
import { generateReasoning } from "./reasoningEngine";

// ─── MAIN PIPELINE ────────────────────────────────────────────────────────────

export function runDecisionEngine(answers, categoryConfig) {
  const {
    tools,
    hardConstraints,
    scoringWeights,
    scoringRules = [],
  } = categoryConfig;

  // Step 1: Apply hard constraints
  const { eligible, eliminated } = applyHardConstraints(answers, tools, hardConstraints);

  // Step 2 & 3: Score and rank remaining tools
  const scored = scoreTools(answers, eligible, scoringWeights, scoringRules);
  const ranked = [...scored].sort((a, b) => b.score - a.score);

  // Handle edge case: all tools eliminated
  if (ranked.length === 0) {
    const reasoning = generateReasoning(answers, [], eliminated);
    return buildResult(answers, [], [], eliminated, reasoning);
  }

  // Step 4: Generate reasoning
  const reasoning = generateReasoning(answers, ranked, eliminated);

  // Step 5: Return
  return buildResult(answers, ranked, scored, eliminated, reasoning);
}

// ─── ADAPTIVE EARLY EXIT ─────────────────────────────────────────────────────
//
// After each answer, App.js calls this to decide whether enough signal exists
// to confidently recommend without asking remaining questions.
//
// Logic:
//   1. Never exit before categoryConfig.minQuestions have been answered
//   2. Run a partial score pass on current answers
//   3. If the top tool leads by >= earlyExitGap points, exit early
//   4. If only one eligible tool remains, exit immediately
//
// The gap threshold scales with category complexity:
//   Simple categories (clear differentiators like fitness_apps) → low gap needed
//   Complex categories (subtle differences like budgeting_apps) → higher gap needed

export function checkEarlyExit(answers, categoryConfig, questionsAnsweredCount) {
  const minQuestions = categoryConfig.minQuestions ?? 3;
  if (questionsAnsweredCount < minQuestions) return false;

  const { tools, hardConstraints, scoringWeights, scoringRules = [] } = categoryConfig;
  const { eligible } = applyHardConstraints(answers, tools, hardConstraints);

  if (eligible.length === 0) return false; // all eliminated — still need to show result via normal flow
  if (eligible.length === 1) return true;  // only one tool survives — no more questions needed

  const scored = scoreTools(answers, eligible, scoringWeights, scoringRules);
  const ranked = [...scored].sort((a, b) => b.score - a.score);

  const gap = ranked[0].score - (ranked[1]?.score ?? 0);
  const threshold = categoryConfig.earlyExitGap ?? 8;

  return gap >= threshold;
}

// ─── HARD CONSTRAINT PASS ────────────────────────────────────────────────────

function applyHardConstraints(answers, tools, hardConstraints) {
  const eliminated = [];
  const eligible = [];

  for (const tool of tools) {
    const failedConstraint = hardConstraints.find((c) => c.check(answers, tool));

    if (failedConstraint) {
      eliminated.push({
        tool,
        constraintId: failedConstraint.id,
        reason: failedConstraint.reason(answers, tool),
      });
    } else {
      eligible.push(tool);
    }
  }

  return { eligible, eliminated };
}

// ─── RESULT BUILDER ───────────────────────────────────────────────────────────

function buildResult(answers, ranked, allScored, eliminated, reasoning) {
  const scoringLog = allScored.flatMap((t) => t.scoringLog || []);
  const scores = Object.fromEntries(allScored.map((t) => [t.name, t.score]));

  return {
    best: ranked[0] || null,
    alternative: ranked[1] || null,
    ranked,
    reasoning,
    debug: {
      userAnswers: answers,
      eliminated,
      scores,
      scoringLog,
      rankedNames: ranked.map((t) => ({ name: t.name, score: t.score })),
    },
  };
}
