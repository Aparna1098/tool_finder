export const SCORING_WEIGHTS = {
  best_for_match: 3,
  avoid_if_penalty: -3,
  free_tier_bonus: 1,
};

export const HARD_CONSTRAINTS = [
  {
    id: "cross_platform_apple_only_tool",
    check: (answers, tool) =>
      answers.platform_pref === "cross_platform" && tool.apple_only === true,
    reason: (answers, tool) =>
      `${tool.name} is Apple-only — not available on Windows or Android`,
  },
  {
    id: "no_free_tier_solo",
    check: (answers, tool) =>
      answers.team_usage === "solo" &&
      tool.free_tier === false,
    reason: (answers, tool) =>
      `${tool.name} has no free tier — not ideal for solo users`,
  },
];

export const SCORING_RULES = [
  // Bonus for cross-platform tools when user needs cross-platform
  {
    condition: (a, tool) =>
      a.platform_pref === "cross_platform" && !tool.apple_only,
    delta: 2,
    reason: "cross-platform — matches requirement",
  },
  // Bonus for Apple-native feel when user is Apple-only
  {
    condition: (a, tool) =>
      a.platform_pref === "apple_only" && tool.apple_only === true,
    delta: 3,
    reason: "Apple-native — ideal for Apple-only users",
  },
];
