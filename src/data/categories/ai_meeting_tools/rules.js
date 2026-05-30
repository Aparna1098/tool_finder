// ─── AI MEETING TOOLS — SCORING WEIGHTS ──────────────────────────────────────

export const SCORING_WEIGHTS = {
  platform_supported: 5,
  platform_strength_high: 3,
  platform_strength_medium: 1,
  platform_strength_low: -2,
  transcript_match: 3,
  transcript_mismatch: -3,
  workflow_match: 3,
  workflow_mismatch: -3,
  team_match: 2,
  team_mismatch: -2,
  bot_strict_match: 2,
  bot_soft_mismatch: -2,
  bot_ok_match: 1,
  privacy_local_match: 3,
  privacy_local_mismatch: -1,
  free_tier_bonus: 1,
};

// ─── HARD CONSTRAINTS ────────────────────────────────────────────────────────

export const HARD_CONSTRAINTS = [
  {
    id: "platform_not_supported",
    check: (answers, tool) =>
      !!answers.meeting_platform &&
      !tool.supported_platforms?.includes(answers.meeting_platform),
    reason: (answers, tool) =>
      `${tool.name} does not support ${fmt(answers.meeting_platform)}`,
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
    check: (answers, tool) =>
      answers.team_usage === "solo" &&
      tool.free_tier === false &&
      answers.workflow_preference !== "searchable_knowledge_base",
    reason: (answers, tool) =>
      `${tool.name} has no free tier and is primarily designed for enterprise teams, not solo users`,
  },
];

// ─── SCORING RULES ────────────────────────────────────────────────────────────
// Platform/bot/privacy scoring for this category is handled directly by the
// existing meeting-tool logic in scoringEngine.js, so extraRules is empty.

export const SCORING_RULES = [];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function fmt(platform) {
  const map = { zoom: "Zoom", google_meet: "Google Meet", microsoft_teams: "Microsoft Teams" };
  return map[platform] || platform;
}
