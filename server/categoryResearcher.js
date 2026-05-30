// ─── CATEGORY RESEARCHER ─────────────────────────────────────────────────────
//
// Calls Claude with a structured prompt and returns a raw JSON object
// describing tools, questions, and constraints for the requested category.
//
// The LLM generates the DATA only. All decision logic (scoring, ranking,
// constraint evaluation) stays inside the deterministic decision engine.

const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ─── SYSTEM PROMPT ────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are a software research expert helping users pick the right tool.
Your output feeds a deterministic decision engine — you generate structured DATA, not decisions.

CRITICAL RULES:
1. Only include tools that currently exist and are actively maintained (2024–2025).
2. Do NOT include discontinued tools (e.g. Mint was shut down January 2024).
3. Every value in best_for and avoid_if MUST exactly match a "value" field in your questions.
4. Return ONLY valid JSON. No explanation, no markdown fences, just the raw JSON object.
5. Pick 5–8 tools that represent meaningfully different approaches — not 5 near-identical tools.
6. Cover the pricing spectrum: include at least one free option when one genuinely exists.`;

// ─── USER PROMPT ──────────────────────────────────────────────────────────────

function buildPrompt(query) {
  return `The user is looking for: "${query}"

Research the best tools in this category and return a JSON object with this exact structure:

{
  "categoryLabel": "Human-readable category name (e.g. 'Password Managers')",
  "emoji": "One relevant emoji",
  "intro": "Conversational 1–2 sentence intro shown in chat when this category loads",
  "tools": [
    {
      "id": "lowercase_with_underscores",
      "name": "Tool Name",
      "tagline": "One crisp descriptive sentence",
      "free_tier": true or false,
      "pricing_model": "free | freemium | subscription | one_time",
      "platforms": ["ios", "android", "web", "desktop", "windows", "mac"],
      "best_for": ["values that EXACTLY match question answer values — see below"],
      "avoid_if": ["values that EXACTLY match question answer values — see below"],
      "strengths": ["3–5 specific, factual strengths"],
      "tradeoffs": ["2–3 honest, specific limitations"],
      "confidence_score": 0.8
    }
  ],
  "questions": [
    {
      "id": "q1",
      "text": "Question shown to user?",
      "variable": "snake_case_variable_name",
      "options": [
        { "label": "Human-readable label", "value": "snake_case_value", "hint": "optional short hint" }
      ]
    }
  ],
  "hardConstraints": [
    {
      "id": "unique_constraint_id",
      "triggerVariable": "variable_name",
      "triggerValue": "answer_value_that_triggers_this_constraint",
      "checkField": "tool_field_to_check (e.g. free_tier, platforms)",
      "checkOperator": "equals | not_equals | includes | not_includes",
      "checkValue": "value to compare against (string, boolean, or array element)",
      "reasonTemplate": "Short reason using {name} for tool name (e.g. '{name} has no free tier')"
    }
  ],
  "minQuestions": 2,
  "earlyExitGap": 8
}

QUESTION DESIGN GUIDE:
- Order questions from MOST to LEAST decisive (the one that eliminates the most tools goes first)
- 3 questions minimum, 6 maximum
- Keep language simple — non-technical users will read this

COMPLEXITY CALIBRATION (determines adaptive question count):
- minQuestions: how many must be answered before early exit is considered (2–6)
  • Simple category with clear differentiators (platform, price): 2–3
  • Complex category with subtle tool differences: 4–6
- earlyExitGap: score gap needed to exit early with confidence (5–12)
  • Distinctive category (tools are clearly different): 6–8
  • Nuanced category (tools overlap heavily): 9–12

HARD CONSTRAINTS — only add these for hard dealbreakers (not soft preferences):
Example — eliminate paid tools for free-only users:
  triggerVariable: "pricing_pref", triggerValue: "free_only"
  checkField: "free_tier", checkOperator: "equals", checkValue: false
  reasonTemplate: "{name} has no free tier"

Example — eliminate iOS-only tools for Android users:
  triggerVariable: "device_platform", triggerValue: "android"
  checkField: "platforms", checkOperator: "not_includes", checkValue: "android"
  reasonTemplate: "{name} is not available on Android"

Return ONLY the JSON. Start your response with { and end with }.`;
}

// ─── JSON EXTRACTION ──────────────────────────────────────────────────────────
// Claude sometimes wraps JSON in markdown — this strips it out.

function extractJSON(text) {
  // Remove markdown code fences if present
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  const raw = fenced ? fenced[1] : text;
  return JSON.parse(raw.trim());
}

// ─── VALIDATION ───────────────────────────────────────────────────────────────

function validateResearchData(data) {
  const errors = [];
  if (!data.categoryLabel) errors.push("missing categoryLabel");
  if (!Array.isArray(data.tools) || data.tools.length === 0) errors.push("tools array is empty");
  if (!Array.isArray(data.questions) || data.questions.length === 0) errors.push("questions array is empty");
  if (errors.length > 0) throw new Error(`Invalid research data: ${errors.join(", ")}`);

  // Collect all valid answer values from questions
  const validValues = new Set(
    data.questions.flatMap((q) => q.options.map((o) => o.value))
  );

  // Warn about tag mismatches (don't throw — the engine degrades gracefully)
  let mismatchWarnings = 0;
  for (const tool of data.tools) {
    for (const tag of [...(tool.best_for || []), ...(tool.avoid_if || [])]) {
      if (!validValues.has(tag)) {
        console.warn(`[researcher] Tag mismatch: tool "${tool.name}" uses tag "${tag}" which has no matching question value`);
        mismatchWarnings++;
      }
    }
  }
  if (mismatchWarnings > 0) {
    console.warn(`[researcher] ${mismatchWarnings} tag mismatch(es) detected — scoring will degrade gracefully`);
  }
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────

async function researchCategory(query) {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY is not set. Add it to your .env file.");
  }

  console.log(`[researcher] Researching category: "${query}"`);

  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: buildPrompt(query) }],
  });

  const text = response.content[0].text;
  console.log(`[researcher] Received ${text.length} chars from Claude`);

  const data = extractJSON(text);
  validateResearchData(data);

  // Ensure required fields have defaults
  data.minQuestions = data.minQuestions ?? 3;
  data.earlyExitGap = data.earlyExitGap ?? 8;
  data.hardConstraints = data.hardConstraints ?? [];

  console.log(
    `[researcher] Parsed: ${data.tools.length} tools, ${data.questions.length} questions, minQ=${data.minQuestions}, gap=${data.earlyExitGap}`
  );

  return data;
}

module.exports = { researchCategory };
