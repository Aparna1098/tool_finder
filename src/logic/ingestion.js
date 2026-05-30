// ─── EVIDENCE INGESTION UTILITIES ─────────────────────────────────────────────
//
// This module provides the structured format and validation helpers for adding
// or updating tool data from web research.
//
// To add a new tool:
//   1. Research it using official docs, integrations pages, review sites, Reddit
//   2. Fill in a TOOL_TEMPLATE (below) — never guess; record confidence honestly
//   3. Add evidence entries for every non-obvious claim
//   4. Add the tool object to src/data/tools.js
//   5. Update best_for / avoid_if tags to match the scoring engine's vocabulary
//
// This is NOT an autonomous scraper. It is a structured ingestion contract
// that keeps tool data auditable and traceable.

// ─── EVIDENCE SCHEMA ─────────────────────────────────────────────────────────
//
// Use this shape for every evidence entry attached to a tool.
// `confidence` reflects how certain we are of the claim from this source:
//   0.9–1.0: Official documentation or product page
//   0.7–0.9: Reputable review sites (G2, Capterra, TechRadar)
//   0.5–0.7: Community sources (Reddit, Twitter/X, Hacker News)
//   < 0.5:   Hearsay or unverified — flag explicitly

export const EVIDENCE_SCHEMA = {
  source: "",        // "official_site" | "official_docs" | "review_site" | "reddit" | "hacker_news" | "press"
  url: "",           // Source URL
  claim: "",         // The specific factual claim (one claim per entry)
  confidence: 0,     // 0.0 – 1.0
  verified_date: "", // ISO date string, e.g. "2024-11-01"
};

// ─── TOOL TEMPLATE ────────────────────────────────────────────────────────────
//
// Copy this and fill it in when adding a new tool.
// Every field is required. Use null for unknown values (not empty strings).

export const TOOL_TEMPLATE = {
  id: "",                        // lowercase, underscore, e.g. "my_tool"
  name: "",                      // Display name, e.g. "MyTool"
  tagline: "",                   // One-line description for UI

  category: "meeting_note_taker", // Keep this consistent for the initial niche

  // PLATFORMS — only include platforms you have evidence for
  supported_platforms: [],       // ["zoom", "google_meet", "microsoft_teams"]
  platform_strength: {
    zoom: null,                  // "high" | "medium" | "low" | null
    google_meet: null,
    microsoft_teams: null,
  },

  requires_bot: null,            // true | false
  local_first: false,            // true only if data is primarily processed locally

  // SCORING VOCABULARY — use exact strings from questions.js variable values
  best_for: [],
  avoid_if: [],

  strengths: [],                 // Human-readable strengths for the result card
  tradeoffs: [],                 // Honest limitations

  pricing_model: "",             // "freemium" | "subscription" | "one_time"
  free_tier: null,               // true | false

  evidence: [],                  // Array of EVIDENCE_SCHEMA objects
  confidence_score: 0,           // Aggregate: average of evidence confidences
};

// ─── VALIDATION ───────────────────────────────────────────────────────────────
//
// Run this against a tool object before adding it to tools.js.
// Returns an array of validation errors (empty = passes).

export function validateTool(tool) {
  const errors = [];

  if (!tool.id) errors.push("Missing: id");
  if (!tool.name) errors.push("Missing: name");
  if (!tool.tagline) errors.push("Missing: tagline");
  if (!tool.supported_platforms?.length) errors.push("Missing: supported_platforms (must have at least one)");
  if (tool.requires_bot === null) errors.push("Missing: requires_bot (must be true or false)");
  if (tool.free_tier === null) errors.push("Missing: free_tier (must be true or false)");
  if (!tool.strengths?.length) errors.push("Missing: strengths (at least one required)");
  if (!tool.tradeoffs?.length) errors.push("Missing: tradeoffs (at least one required)");
  if (!tool.evidence?.length) errors.push("Missing: evidence (at least one source required)");
  if (tool.confidence_score <= 0) errors.push("Missing: confidence_score (must be > 0)");

  // Check best_for tags match known vocabulary
  const KNOWN_TAGS = [
    "full_transcripts", "summaries_only",
    "solo", "team",
    "zoom", "google_meet", "microsoft_teams",
    "strict_no_bots", "prefer_no_bots", "bots_ok",
    "simple_notes", "action_items", "searchable_knowledge_base",
    "local_first", "cloud_ok",
  ];
  for (const tag of tool.best_for || []) {
    if (!KNOWN_TAGS.includes(tag)) {
      errors.push(`Unknown tag in best_for: "${tag}" — check questions.js variable values`);
    }
  }

  return errors;
}

// ─── CONFIDENCE AGGREGATION ───────────────────────────────────────────────────
//
// Compute a tool's overall confidence_score from its evidence array.

export function computeConfidenceScore(evidence) {
  if (!evidence || evidence.length === 0) return 0;
  const sum = evidence.reduce((acc, e) => acc + (e.confidence || 0), 0);
  return Math.round((sum / evidence.length) * 100) / 100;
}

// ─── EXAMPLE: ADDING A NEW TOOL ───────────────────────────────────────────────
//
// Suppose you want to add "Notta" (a newer transcription tool).
// Research steps:
//   1. Visit notta.ai → confirm supported platforms from their integrations page
//   2. Check if a bot joins (look for "notetaker" or "bot" in their FAQ)
//   3. Read 10+ G2 reviews for common strengths and complaints
//   4. Check Reddit r/productivity and r/remotework for real user opinions
//
// Then fill in TOOL_TEMPLATE with real evidence and call validateTool().
//
// const notta = {
//   id: "notta",
//   name: "Notta",
//   tagline: "Cross-platform transcription with 58-language support",
//   ...
//   evidence: [
//     { source: "official_site", url: "https://notta.ai", claim: "...", confidence: 0.95 }
//   ],
//   confidence_score: computeConfidenceScore(evidence),
// };
// console.log(validateTool(notta)); // [] = ready to add
