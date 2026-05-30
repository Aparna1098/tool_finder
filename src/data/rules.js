// ─── SCORING WEIGHTS ──────────────────────────────────────────────────────────
//
// All numeric weight values live here. Change a number, change system behavior.
// The scoring engine imports these and never contains raw numbers.

export const SCORING_WEIGHTS = {
  // Platform fit
  platform_supported: 5,       // platform is in tool.supported_platforms
  platform_strength_high: 3,   // tool.platform_strength[platform] === "high"
  platform_strength_medium: 1, // tool.platform_strength[platform] === "medium"
  platform_strength_low: -2,   // tool.platform_strength[platform] === "low"

  // Transcript / summary match
  transcript_match: 3,         // tool.best_for includes transcript_preference value
  transcript_mismatch: -3,     // tool.avoid_if includes transcript_preference value

  // Workflow match
  workflow_match: 3,            // tool.best_for includes workflow_preference value
  workflow_mismatch: -3,        // tool.avoid_if includes workflow_preference value

  // Team usage
  team_match: 2,                // tool.best_for includes team_usage value
  team_mismatch: -2,            // tool.avoid_if includes team_usage value

  // Bot preference
  bot_strict_match: 2,          // strict_no_bots → tool.requires_bot === false
  bot_soft_mismatch: -2,        // prefer_no_bots → tool.requires_bot === true
  bot_ok_match: 1,              // bots_ok → tool.requires_bot === true (slight bonus for being open)

  // Privacy
  privacy_local_match: 3,       // local_first → tool.local_first === true
  privacy_local_mismatch: -1,   // local_first → tool.local_first === false (soft penalty)

  // Free tier bonus (tie-breaker)
  free_tier_bonus: 1,
};

// ─── HARD CONSTRAINTS ────────────────────────────────────────────────────────
//
// Hard constraints ELIMINATE tools before scoring begins.
// They are NOT score penalties — a constrained tool is fully removed.
//
// Each entry:
//   id         → unique identifier for debugging
//   check      → function(answers, tool) → bool; true = tool is eliminated
//   reason     → function(answers, tool) → human-readable elimination reason

export const HARD_CONSTRAINTS = [
  {
    id: "platform_not_supported",
    check: (answers, tool) =>
      !!answers.meeting_platform &&
      !tool.supported_platforms.includes(answers.meeting_platform),
    reason: (answers, tool) =>
      `${tool.name} does not support ${formatPlatform(answers.meeting_platform)}`,
  },

  {
    id: "strict_no_bot",
    check: (answers, tool) =>
      answers.bot_preference === "strict_no_bots" && tool.requires_bot === true,
    reason: (answers, tool) =>
      `${tool.name} requires a bot to join the meeting, which conflicts with your hard no-bot requirement`,
  },

  {
    id: "local_first_requires_cloud",
    check: (answers, tool) =>
      answers.privacy_preference === "local_first" && tool.local_first === false,
    reason: (answers, tool) =>
      `${tool.name} processes recordings in the cloud, which conflicts with your local-first privacy requirement`,
  },

  {
    id: "no_free_tier_solo",
    // Eliminate tools with no free tier for solo users who didn't explicitly
    // pick a paid workflow — Avoma is the main target here.
    check: (answers, tool) =>
      answers.team_usage === "solo" &&
      tool.free_tier === false &&
      answers.workflow_preference !== "searchable_knowledge_base",
    reason: (answers, tool) =>
      `${tool.name} has no free tier and is primarily designed for enterprise teams, not solo users`,
  },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function formatPlatform(platform) {
  const map = {
    zoom: "Zoom",
    google_meet: "Google Meet",
    microsoft_teams: "Microsoft Teams",
  };
  return map[platform] || platform;
}
