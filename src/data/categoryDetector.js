// ─── CATEGORY DETECTOR ────────────────────────────────────────────────────────
//
// Deterministic keyword-based classifier. No LLMs, no ambiguity.
// Scans user free-text input for keywords and returns a category ID.
// Returns null if no match is found — caller should show clarification chips.

const KEYWORD_MAP = [
  {
    category: "ai_meeting_tools",
    keywords: [
      "meeting", "transcript", "notes", "note taking", "notetaker",
      "zoom", "otter", "fathom", "fireflies", "grain", "granola", "tldv",
      "record meeting", "meeting summary", "meeting notes", "call recording",
    ],
  },
  {
    category: "fitness_apps",
    keywords: [
      "gym", "workout", "fitness", "exercise", "lifting", "weights",
      "habit", "routine", "habit tracker", "streaks", "habitica",
      "strong", "hevy", "fitbod", "jefit", "loop",
      "training", "track workouts", "running", "steps",
    ],
  },
  {
    category: "productivity_tools",
    keywords: [
      "task", "todo", "to-do", "productivity", "organize", "organisation",
      "project", "notion", "todoist", "ticktick", "things", "clickup",
      "tasks", "project management", "planner", "gtd",
    ],
  },
  {
    category: "budgeting_apps",
    keywords: [
      "budget", "budgeting", "money", "finance", "spending", "expenses",
      "savings", "ynab", "mint", "monarch", "pocketguard", "goodbudget",
      "bank", "track spending", "personal finance", "financial",
    ],
  },
  {
    category: "ai_tools",
    keywords: [
      "ai", "chatgpt", "claude", "llm", "chatbot", "perplexity", "poe",
      "ai assistant", "writing assistant", "artificial intelligence",
      "gpt", "language model", "openai", "anthropic",
    ],
  },
];

export function detectCategory(input) {
  if (!input || typeof input !== "string") return null;
  const lower = input.toLowerCase().trim();

  for (const entry of KEYWORD_MAP) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.category;
    }
  }
  return null;
}
