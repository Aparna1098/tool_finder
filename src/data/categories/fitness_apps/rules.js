export const SCORING_WEIGHTS = {
  best_for_match: 3,
  avoid_if_penalty: -3,
  free_tier_bonus: 1,
};

export const HARD_CONSTRAINTS = [
  {
    id: "ios_not_supported",
    check: (answers, tool) =>
      answers.device_platform === "ios" && !tool.platforms?.includes("ios"),
    reason: (answers, tool) =>
      `${tool.name} is not available on iOS`,
  },
  {
    id: "android_not_supported",
    check: (answers, tool) =>
      answers.device_platform === "android" && !tool.platforms?.includes("android"),
    reason: (answers, tool) =>
      `${tool.name} is not available on Android`,
  },
  {
    id: "no_free_tier",
    check: (answers, tool) =>
      answers.pricing_pref === "free_only" && tool.free_tier === false,
    reason: (answers, tool) =>
      `${tool.name} requires a subscription — no free tier available`,
  },
];

// Platform match scoring (can't be expressed purely via best_for/avoid_if tags)
export const SCORING_RULES = [
  {
    condition: (a, tool) =>
      a.device_platform === "ios" && tool.platforms?.includes("ios"),
    delta: 3,
    reason: "available on iOS",
  },
  {
    condition: (a, tool) =>
      a.device_platform === "android" && tool.platforms?.includes("android"),
    delta: 3,
    reason: "available on Android",
  },
  {
    condition: (a, tool) =>
      a.device_platform === "both_platforms" &&
      tool.platforms?.includes("ios") &&
      tool.platforms?.includes("android"),
    delta: 3,
    reason: "available on both iOS and Android",
  },
  {
    condition: (a, tool) =>
      a.device_platform === "both_platforms" &&
      (!tool.platforms?.includes("ios") || !tool.platforms?.includes("android")),
    delta: -2,
    reason: "only supports one platform — user wants both",
  },
];
