// ─── QUESTION SCHEMA ──────────────────────────────────────────────────────────
//
// Each question:
//   id         → unique identifier
//   text        → what the bot asks (conversational tone)
//   variable    → the answers key this maps to
//   options     → clickable choices: { label, value }
//   condition   → optional function(answers) → bool; if false, question is skipped
//
// The engine walks through questions in order, skipping any whose condition
// returns false based on previously collected answers.

export const QUESTIONS = [
  {
    id: "q_transcript",
    text: "When a meeting ends, what matters most to you?",
    variable: "transcript_preference",
    options: [
      {
        label: "Full verbatim transcripts",
        value: "full_transcripts",
        hint: "Every word, searchable and referenceable",
      },
      {
        label: "Clean AI summaries",
        value: "summaries_only",
        hint: "Key points and decisions, no wall of text",
      },
    ],
    condition: null,
  },

  {
    id: "q_platform",
    text: "Which video platform does your team mainly use?",
    variable: "meeting_platform",
    options: [
      { label: "Zoom", value: "zoom" },
      { label: "Google Meet", value: "google_meet" },
      { label: "Microsoft Teams", value: "microsoft_teams" },
    ],
    condition: null,
  },

  {
    id: "q_team",
    text: "Is this for yourself, or does your whole team need access?",
    variable: "team_usage",
    options: [
      { label: "Just me", value: "solo" },
      { label: "My team needs it too", value: "team" },
    ],
    condition: null,
  },

  {
    id: "q_bot",
    text: "Some tools join your meeting as a bot participant. How do you feel about that?",
    variable: "bot_preference",
    options: [
      {
        label: "Hard no — no bots",
        value: "strict_no_bots",
        hint: "This eliminates tools that require a bot",
      },
      {
        label: "I'd prefer to avoid it",
        value: "prefer_no_bots",
        hint: "Soft preference — bot tools get a score penalty",
      },
      {
        label: "Fine with me",
        value: "bots_ok",
        hint: "No preference",
      },
    ],
    condition: null,
  },

  {
    id: "q_workflow",
    text: "What's the main reason you need meeting notes?",
    variable: "workflow_preference",
    options: [
      {
        label: "Quick reference after meetings",
        value: "simple_notes",
      },
      {
        label: "Track action items and follow-ups",
        value: "action_items",
      },
      {
        label: "Build a searchable meeting knowledge base",
        value: "searchable_knowledge_base",
      },
    ],
    condition: null,
  },

  {
    id: "q_privacy",
    text: "Any data privacy requirements?",
    variable: "privacy_preference",
    options: [
      {
        label: "Prefer notes processed locally",
        value: "local_first",
        hint: "Limits options — mainly macOS tools like Granola",
      },
      {
        label: "Cloud storage is fine",
        value: "cloud_ok",
      },
    ],
    // Only ask if the user is a solo user — teams rarely pick local-first tools.
    // Also skip if they've already chosen strict_no_bots + solo (Granola will
    // rank highly anyway, so we avoid a redundant confirming question).
    condition: (answers) => answers.team_usage === "solo",
  },
];
