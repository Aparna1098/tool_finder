// ─── REASONING ENGINE ─────────────────────────────────────────────────────────
//
// Converts structured scoring results into human-readable explanations.
// All output is DETERMINISTIC — no LLMs, no randomness.
//
// The goal is to explain WHY a recommendation was made using the user's
// actual answers, not generic copy-paste marketing text.

const PLATFORM_LABELS = {
  zoom: "Zoom",
  google_meet: "Google Meet",
  microsoft_teams: "Microsoft Teams",
};

const TRANSCRIPT_LABELS = {
  full_transcripts: "full verbatim transcripts",
  summaries_only: "clean AI summaries",
};

const WORKFLOW_LABELS = {
  simple_notes: "quick post-meeting reference",
  action_items: "action item tracking",
  searchable_knowledge_base: "a searchable knowledge base",
};

const TEAM_LABELS = {
  solo: "personal use",
  team: "team access",
};

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────

export function generateReasoning(answers, rankedTools, eliminatedTools) {
  if (rankedTools.length === 0) {
    return buildNoResultsReasoning(answers, eliminatedTools);
  }

  const best = rankedTools[0];
  const alternative = rankedTools[1] || null;

  return {
    opening: buildOpening(answers),
    bestFitExplanation: buildBestFitExplanation(answers, best, alternative),
    whyBullets: buildWhyBullets(answers, best),
    tradeoffSummary: buildTradeoffSummary(answers, best),
    alternativeReasoning: alternative
      ? buildAlternativeReasoning(answers, best, alternative)
      : null,
    eliminatedSummaries: buildEliminatedSummaries(eliminatedTools),
    uncertaintyNote: buildUncertaintyNote(best, rankedTools),
  };
}

// ─── OPENING STATEMENT ───────────────────────────────────────────────────────

function buildOpening(answers) {
  const parts = [];

  if (answers.meeting_platform) {
    parts.push(`You're on ${PLATFORM_LABELS[answers.meeting_platform]}`);
  }
  if (answers.transcript_preference) {
    parts.push(`want ${TRANSCRIPT_LABELS[answers.transcript_preference]}`);
  }
  if (answers.team_usage) {
    parts.push(`using this for ${TEAM_LABELS[answers.team_usage]}`);
  }
  if (answers.bot_preference === "strict_no_bots") {
    parts.push("with a strict no-bot requirement");
  } else if (answers.bot_preference === "prefer_no_bots") {
    parts.push("and prefer to avoid bots if possible");
  }
  if (answers.workflow_preference) {
    parts.push(`focusing on ${WORKFLOW_LABELS[answers.workflow_preference]}`);
  }
  if (answers.privacy_preference === "local_first") {
    parts.push("and care about keeping data local");
  }

  if (parts.length === 0) return "Based on your answers, here's what I'd recommend.";

  return parts.join(", ") + ". Here's what fits best.";
}

// ─── BEST FIT EXPLANATION ────────────────────────────────────────────────────

function buildBestFitExplanation(answers, best, alternative) {
  const lines = [];

  // Lead with the primary reason
  const primaryReason = getPrimaryReason(answers, best);
  if (primaryReason) lines.push(primaryReason);

  // Mention the score gap if it's meaningful
  if (alternative && best.score - alternative.score > 3) {
    lines.push(
      `${best.name} scored notably higher than ${alternative.name} — this isn't a close call.`
    );
  } else if (alternative && best.score - alternative.score <= 2) {
    lines.push(
      `${best.name} and ${alternative.name} are close. The gap is small — your priorities may tip it.`
    );
  }

  return lines.join(" ");
}

function getPrimaryReason(answers, tool) {
  // Pick the most impactful match to lead with
  if (answers.bot_preference === "strict_no_bots" && !tool.requires_bot) {
    return `${tool.name} is one of the few tools that works without a meeting bot — which is your hard requirement.`;
  }
  if (answers.privacy_preference === "local_first" && tool.local_first) {
    return `${tool.name} is the standout option for users who want data processed locally.`;
  }
  if (answers.transcript_preference === "full_transcripts" && tool.best_for.includes("full_transcripts")) {
    return `${tool.name} is built for full transcript workflows — it's where it genuinely excels.`;
  }
  if (answers.workflow_preference === "searchable_knowledge_base" && tool.best_for.includes("searchable_knowledge_base")) {
    return `${tool.name} is designed for building a searchable meeting knowledge base — exactly what you're after.`;
  }
  if (answers.meeting_platform && tool.platform_strength[answers.meeting_platform] === "high") {
    return `${tool.name} has one of the strongest integrations with ${PLATFORM_LABELS[answers.meeting_platform]}.`;
  }
  return null;
}

// ─── WHY BULLETS ─────────────────────────────────────────────────────────────

function buildWhyBullets(answers, tool) {
  const bullets = [];

  if (answers.meeting_platform) {
    const strength = tool.platform_strength[answers.meeting_platform];
    const platform = PLATFORM_LABELS[answers.meeting_platform];
    if (strength === "high") {
      bullets.push(`Strong native integration with ${platform}`);
    } else if (strength === "medium") {
      bullets.push(`Solid ${platform} support (though not its primary platform)`);
    }
  }

  if (answers.transcript_preference === "full_transcripts" && tool.best_for.includes("full_transcripts")) {
    bullets.push("Built for full verbatim transcript workflows");
  }
  if (answers.transcript_preference === "summaries_only" && tool.best_for.includes("summaries_only")) {
    bullets.push("Clean AI summaries — concise and readable");
  }

  if (answers.bot_preference === "strict_no_bots" && !tool.requires_bot) {
    bullets.push("No meeting bot required — meets your hard requirement");
  } else if (answers.bot_preference === "prefer_no_bots" && !tool.requires_bot) {
    bullets.push("Works without a bot participant — matches your preference");
  }

  if (answers.workflow_preference === "action_items" && tool.best_for.includes("action_items")) {
    bullets.push("Automatically extracts action items and next steps");
  }
  if (answers.workflow_preference === "searchable_knowledge_base" && tool.best_for.includes("searchable_knowledge_base")) {
    bullets.push("Powers a searchable transcript knowledge base across all past meetings");
  }
  if (answers.workflow_preference === "simple_notes" && tool.best_for.includes("simple_notes")) {
    bullets.push("Lightweight and focused — no feature overload");
  }

  if (answers.team_usage === "team" && tool.best_for.includes("team")) {
    bullets.push("Designed for team collaboration and shared note access");
  }
  if (answers.team_usage === "solo" && tool.best_for.includes("solo")) {
    bullets.push("Well-suited for individual users — no team overhead");
  }

  if (answers.privacy_preference === "local_first" && tool.local_first) {
    bullets.push("Processes audio locally — aligns with your privacy requirement");
  }

  // Pad with tool strengths if we couldn't match enough user inputs
  if (bullets.length < 2) {
    tool.strengths.slice(0, 3 - bullets.length).forEach((s) => bullets.push(s));
  }

  return bullets.slice(0, 5);
}

// ─── TRADEOFF SUMMARY ─────────────────────────────────────────────────────────

function buildTradeoffSummary(answers, tool) {
  const notes = [];

  if (answers.bot_preference === "prefer_no_bots" && tool.requires_bot) {
    notes.push(
      `${tool.name} does use a meeting bot — this slightly conflicts with your preference, but the overall fit still outweighs this concern.`
    );
  }
  if (answers.transcript_preference === "full_transcripts" && tool.avoid_if.includes("full_transcripts")) {
    notes.push(
      `${tool.name} is more summary-focused than transcript-focused. You may want to check whether its transcript output meets your depth requirements.`
    );
  }
  if (answers.meeting_platform && tool.platform_strength[answers.meeting_platform] === "medium") {
    notes.push(
      `${PLATFORM_LABELS[answers.meeting_platform]} is not ${tool.name}'s primary platform — integration quality is solid but not its strongest.`
    );
  }

  // Append the tool's own stated tradeoffs (first 2)
  tool.tradeoffs.slice(0, 2).forEach((t) => notes.push(t));

  return notes.slice(0, 3);
}

// ─── ALTERNATIVE REASONING ────────────────────────────────────────────────────

function buildAlternativeReasoning(answers, best, alternative) {
  const whenLines = [];

  // Find what the alternative does better
  if (alternative.best_for.includes("full_transcripts") && !best.best_for.includes("full_transcripts")) {
    whenLines.push("you later decide you need full verbatim transcripts");
  }
  if (alternative.best_for.includes("searchable_knowledge_base") && !best.best_for.includes("searchable_knowledge_base")) {
    whenLines.push("building a searchable knowledge base becomes important");
  }
  if (alternative.best_for.includes("team") && answers.team_usage === "solo") {
    whenLines.push("your usage grows to include teammates");
  }
  if (!alternative.requires_bot && best.requires_bot) {
    whenLines.push("a bot-free experience becomes a hard requirement");
  }
  if (alternative.local_first && !best.local_first) {
    whenLines.push("data privacy and local processing become a priority");
  }

  const when =
    whenLines.length > 0
      ? `Consider ${alternative.name} if ${whenLines.join(" or ")}.`
      : `${alternative.name} is the next strongest option overall.`;

  return {
    name: alternative.name,
    tagline: alternative.tagline,
    strengths: alternative.strengths.slice(0, 3),
    when,
    score: alternative.score,
  };
}

// ─── ELIMINATED TOOL SUMMARIES ───────────────────────────────────────────────

function buildEliminatedSummaries(eliminatedTools) {
  return eliminatedTools.map((e) => ({
    name: e.tool.name,
    reason: e.reason,
  }));
}

// ─── UNCERTAINTY NOTE ─────────────────────────────────────────────────────────

function buildUncertaintyNote(best, rankedTools) {
  const gap = rankedTools[1] ? best.score - rankedTools[1].score : 10;
  const lowConfidence = best.confidence_score < 0.85;

  if (gap <= 1) {
    return "This is a very close call between the top two options. Either could work well — review both tradeoff sections before deciding.";
  }
  if (lowConfidence) {
    return `Note: ${best.name} is a newer or less-documented tool. The recommendation is based on available evidence, but verify current features on their official site.`;
  }
  return null;
}

// ─── NO RESULTS FALLBACK ─────────────────────────────────────────────────────

function buildNoResultsReasoning(answers, eliminatedTools) {
  return {
    opening: "Your requirements are very strict — no tools passed all constraints.",
    bestFitExplanation: "The combination of requirements (especially strict no-bot + platform + privacy) eliminated everything. Consider relaxing one constraint.",
    whyBullets: [],
    tradeoffSummary: [],
    alternativeReasoning: null,
    eliminatedSummaries: buildEliminatedSummaries(eliminatedTools),
    uncertaintyNote: "Try relaxing the bot preference from 'strict no-bots' to 'prefer no bots' to see more options.",
  };
}
