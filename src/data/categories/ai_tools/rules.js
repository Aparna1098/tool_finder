export const SCORING_WEIGHTS = {
  best_for_match: 3,
  avoid_if_penalty: -3,
  free_tier_bonus: 1,
};

export const HARD_CONSTRAINTS = [
  {
    id: "no_free_tier",
    check: (answers, tool) =>
      answers.pricing_pref === "free_only" && tool.free_tier === false,
    reason: (answers, tool) =>
      `${tool.name} requires a paid subscription — no free tier available`,
  },
  {
    id: "deep_integrations_not_supported",
    check: (answers, tool) =>
      answers.integration_need === "deep_integrations" && tool.no_integrations === true,
    reason: (answers, tool) =>
      `${tool.name} does not support deep integrations into external tools`,
  },
  {
    id: "standalone_tool_not_integrated",
    // Notion AI is only useful if you already use Notion — eliminate it for
    // users who explicitly want a standalone tool
    check: (answers, tool) =>
      tool.id === "notion_ai" && answers.integration_need === "standalone_fine",
    reason: () =>
      `Notion AI only works inside a Notion workspace — not useful as a standalone tool`,
  },
];

export const SCORING_RULES = [
  // Bonus for real-time search capability when user wants research
  {
    condition: (a, tool) =>
      a.primary_use === "research_search" && tool.id === "perplexity",
    delta: 3,
    reason: "built for real-time research with source citations",
  },
  // Bonus for integration match
  {
    condition: (a, tool) =>
      a.integration_need === "deep_integrations" && !tool.no_integrations,
    delta: 1,
    reason: "supports integrations — matches your requirement",
  },
];
