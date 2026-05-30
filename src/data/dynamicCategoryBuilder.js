// ─── DYNAMIC CATEGORY BUILDER ─────────────────────────────────────────────────
//
// Converts raw LLM research data into a categoryConfig object that the existing
// decision engine can consume directly — identical shape to the static configs
// in categoryRegistry.js.
//
// The LLM generates DATA. This file converts it to a function-based format.
// The decision engine remains 100% deterministic.

// ─── HARD CONSTRAINT BUILDER ──────────────────────────────────────────────────
//
// The LLM returns declarative constraint descriptions. This converts them to
// the {id, check(answers, tool), reason(answers, tool)} functions the engine expects.
//
// Supported operators:
//   equals          → tool[field] === value
//   not_equals      → tool[field] !== value
//   includes        → Array.isArray(tool[field]) && tool[field].includes(value)
//   not_includes    → Array.isArray(tool[field]) && !tool[field].includes(value)

function buildConstraintFn(declarative) {
  const { triggerVariable, triggerValue, checkField, checkOperator, checkValue } = declarative;

  return {
    id: declarative.id,
    check: (answers, tool) => {
      if (answers[triggerVariable] !== triggerValue) return false;
      const fieldValue = tool[checkField];
      switch (checkOperator) {
        case "not_includes":
          return Array.isArray(fieldValue) ? !fieldValue.includes(checkValue) : false;
        case "includes":
          return Array.isArray(fieldValue) ? fieldValue.includes(checkValue) : false;
        case "not_equals":
          return fieldValue !== checkValue;
        case "equals":
        default:
          return fieldValue === checkValue;
      }
    },
    reason: (answers, tool) =>
      (declarative.reasonTemplate || `${tool.name} does not meet your requirement`).replace(
        "{name}",
        tool.name
      ),
  };
}

// ─── MAIN BUILDER ─────────────────────────────────────────────────────────────

export function buildCategoryConfig(researchData) {
  const {
    categoryLabel,
    emoji,
    intro,
    tools,
    questions,
    hardConstraints = [],
    minQuestions = 3,
    earlyExitGap = 8,
  } = researchData;

  // Ensure every question has condition: null (required by getEligibleQuestions)
  const normalizedQuestions = questions.map((q) => ({
    ...q,
    condition: null,
  }));

  // Ensure every tool has the fields the engine reads defensively
  const normalizedTools = tools.map((tool) => ({
    confidence_score: 0.8,
    platforms: [],
    best_for: [],
    avoid_if: [],
    strengths: [],
    tradeoffs: [],
    ...tool,
  }));

  return {
    // Identity
    id: `dynamic_${Date.now()}`,
    label: categoryLabel,
    emoji: emoji || "🔍",
    description: `${categoryLabel} — researched live`,
    intro: intro || `Got it — I'll help you find the right ${categoryLabel.toLowerCase()}.`,

    // Data
    tools: normalizedTools,
    questions: normalizedQuestions,

    // Scoring — generic weights work for all categories
    scoringWeights: {
      best_for_match: 3,
      avoid_if_penalty: -3,
      free_tier_bonus: 1,
    },

    // Convert declarative LLM constraints → runtime functions
    hardConstraints: hardConstraints.map(buildConstraintFn),

    // No extra scoring rules needed — best_for/avoid_if handles all soft scoring
    scoringRules: [],

    // Adaptive question count (from LLM's complexity assessment)
    minQuestions,
    earlyExitGap,
  };
}
