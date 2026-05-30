// ─── VARIABLES ───────────────────────────────────────────────────────────────
// These are the structured answer slots that the decision engine reads from.
export const VARIABLES = {
  transcript_needed: null,
  team_usage: null,
  platform: null,
  bot_ok: null,
  action_items: null,
};

// ─── QUESTIONS ────────────────────────────────────────────────────────────────
// Each question maps directly to one variable.
// `condition` is an optional function(answers) → boolean that gates when to ask.
export const QUESTIONS = [
  {
    id: "q1",
    text: "Do you want full transcripts of your meetings, or just clean summaries?",
    variable: "transcript_needed",
    options: [
      { label: "Full transcripts", value: "yes" },
      { label: "Just summaries", value: "no" },
    ],
  },
  {
    id: "q2",
    text: "Will multiple teammates need to access the notes?",
    variable: "team_usage",
    options: [
      { label: "Yes, it's a team tool", value: "yes" },
      { label: "No, just for me", value: "no" },
    ],
  },
  {
    id: "q3",
    text: "Which video platform do you mainly use?",
    variable: "platform",
    options: [
      { label: "Zoom", value: "zoom" },
      { label: "Google Meet", value: "google_meet" },
      { label: "Microsoft Teams", value: "teams" },
    ],
  },
  {
    id: "q4",
    text: "Are you okay with a bot joining your meeting as a participant?",
    variable: "bot_ok",
    options: [
      { label: "Yes, that's fine", value: "yes" },
      { label: "No, I'd prefer no bot", value: "no" },
    ],
  },
  {
    id: "q5",
    text: "Do you need automatic action items extracted from meetings?",
    variable: "action_items",
    options: [
      { label: "Yes, definitely", value: "yes" },
      { label: "Not a priority", value: "no" },
    ],
  },
];

// ─── TOOLS ────────────────────────────────────────────────────────────────────
export const TOOLS = [
  {
    name: "Fathom",
    tagline: "Clean summaries, zero friction",
    best_for: ["summaries", "no_bot", "simple_setup", "zoom_preferred"],
    avoid_if: ["transcript_needed"],
    strengths: [
      "Exceptionally clean AI summaries",
      "No bot joins the call — native Zoom integration",
      "Free tier is genuinely useful",
      "Instant setup, zero learning curve",
    ],
    tradeoffs: [
      "Not ideal if you need full verbatim transcripts",
      "Team sharing features are limited on free plan",
      "Primarily optimised for Zoom",
    ],
    constraints: ["zoom_preferred"],
  },
  {
    name: "Otter.ai",
    tagline: "The transcript powerhouse",
    best_for: ["transcript_needed", "team_usage", "action_items"],
    avoid_if: [],
    strengths: [
      "Best-in-class real-time transcription",
      "Solid team workspace with shared notes",
      "Works across Zoom, Meet, and Teams",
      "Automatic action item detection",
    ],
    tradeoffs: [
      "Bot joins as a participant (some find this intrusive)",
      "Free plan has tight minute limits",
      "Summary quality lags behind Fathom",
    ],
    constraints: [],
  },
  {
    name: "Fireflies.ai",
    tagline: "Team intelligence + CRM integrations",
    best_for: ["team_usage", "action_items", "transcript_needed"],
    avoid_if: ["no_bot"],
    strengths: [
      "Powerful search across all past meetings",
      "CRM and Slack integrations",
      "Detailed analytics on meeting topics",
      "Strong action item tracking",
    ],
    tradeoffs: [
      "Always joins as a visible bot — no workaround",
      "Can feel heavy for personal use",
      "Higher cost at team scale",
    ],
    constraints: [],
  },
  {
    name: "Grain",
    tagline: "Highlights and clips for sales teams",
    best_for: ["team_usage", "zoom_preferred", "action_items"],
    avoid_if: [],
    strengths: [
      "Great for clipping and sharing key moments",
      "Built-in coaching and deal intelligence",
      "Clean UI for reviewing recordings",
      "Strong Zoom integration",
    ],
    tradeoffs: [
      "Niche fit — best for sales or customer-facing teams",
      "Not the strongest pure transcription tool",
      "Limited value for solo or internal-only users",
    ],
    constraints: ["zoom_preferred"],
  },
];

// ─── SCORING RULES ────────────────────────────────────────────────────────────
// Each rule: { condition(answers) → boolean, toolName, delta, reason }
// The engine applies these on top of structural best_for / avoid_if scoring.
export const SCORING_RULES = [
  {
    condition: (a) => a.transcript_needed === "yes",
    toolName: "Otter.ai",
    delta: 3,
    reason: "Otter.ai excels at full verbatim transcripts (+3)",
  },
  {
    condition: (a) => a.transcript_needed === "yes",
    toolName: "Fathom",
    delta: -2,
    reason: "Fathom is summary-focused, not ideal for transcripts (-2)",
  },
  {
    condition: (a) => a.bot_ok === "no",
    toolName: "Fireflies.ai",
    delta: -3,
    reason: "Fireflies always joins as a bot — hard mismatch (-3)",
  },
  {
    condition: (a) => a.bot_ok === "no",
    toolName: "Fathom",
    delta: 2,
    reason: "Fathom uses native integration with no bot required (+2)",
  },
  {
    condition: (a) => a.platform === "zoom",
    toolName: "Fathom",
    delta: 2,
    reason: "Fathom has native Zoom integration — ideal fit (+2)",
  },
  {
    condition: (a) => a.platform === "zoom",
    toolName: "Grain",
    delta: 1,
    reason: "Grain is optimised for Zoom (+1)",
  },
  {
    condition: (a) => a.platform === "google_meet" || a.platform === "teams",
    toolName: "Fathom",
    delta: -1,
    reason: "Fathom works best on Zoom; other platforms are secondary (-1)",
  },
  {
    condition: (a) => a.team_usage === "yes",
    toolName: "Fireflies.ai",
    delta: 2,
    reason: "Fireflies is built for team collaboration (+2)",
  },
  {
    condition: (a) => a.team_usage === "yes",
    toolName: "Otter.ai",
    delta: 1,
    reason: "Otter.ai has a solid team workspace (+1)",
  },
  {
    condition: (a) => a.team_usage === "yes",
    toolName: "Grain",
    delta: 2,
    reason: "Grain is designed for team review and coaching (+2)",
  },
  {
    condition: (a) => a.action_items === "yes",
    toolName: "Fireflies.ai",
    delta: 2,
    reason: "Fireflies has strong action item extraction (+2)",
  },
  {
    condition: (a) => a.action_items === "yes",
    toolName: "Otter.ai",
    delta: 1,
    reason: "Otter.ai automatically detects action items (+1)",
  },
  {
    condition: (a) => a.action_items === "yes",
    toolName: "Fathom",
    delta: 1,
    reason: "Fathom highlights key takeaways and next steps (+1)",
  },
];
