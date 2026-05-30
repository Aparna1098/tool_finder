export const SCORING_WEIGHTS = {
  best_for_match: 3,
  avoid_if_penalty: -3,
  free_tier_bonus: 1,
};

export const HARD_CONSTRAINTS = [
  {
    id: "manual_only_bank_sync_required",
    check: (answers, tool) =>
      answers.bank_comfort === "prefer_manual" && tool.requires_bank_sync === true,
    reason: (answers, tool) =>
      `${tool.name} requires linking your bank accounts — not compatible with manual-entry preference`,
  },
  {
    id: "android_apple_only_tool",
    check: (answers, tool) =>
      answers.device_platform === "android" && tool.apple_only === true,
    reason: (answers, tool) =>
      `${tool.name} is iOS/Mac only — not available on Android`,
  },
  {
    id: "no_free_tier",
    check: (answers, tool) =>
      answers.pricing_pref === "free_only" && tool.free_tier === false,
    reason: (answers, tool) =>
      `${tool.name} requires a paid subscription — no free tier available`,
  },
];

export const SCORING_RULES = [
  // Bonus for tools that match bank comfort preference
  {
    condition: (a, tool) =>
      a.bank_comfort === "yes_automate" && tool.requires_bank_sync === true,
    delta: 2,
    reason: "bank sync — matches your automation preference",
  },
  {
    condition: (a, tool) =>
      a.bank_comfort === "prefer_manual" && tool.requires_bank_sync === false,
    delta: 2,
    reason: "no bank sync required — matches your preference",
  },
  // Platform match
  {
    condition: (a, tool) =>
      a.device_platform === "ios" && tool.platforms?.includes("ios"),
    delta: 2,
    reason: "available on iOS",
  },
  {
    condition: (a, tool) =>
      a.device_platform === "android" && tool.platforms?.includes("android"),
    delta: 2,
    reason: "available on Android",
  },
  {
    condition: (a, tool) =>
      a.device_platform === "android" && tool.apple_only === true,
    delta: -3,
    reason: "Apple-only — not available on Android",
  },
];
