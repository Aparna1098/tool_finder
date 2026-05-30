// ─── SCORING ENGINE ───────────────────────────────────────────────────────────
//
// Generic weighted scoring pipeline.
//
// Parameters:
//   answers       — user's collected answers (any category's variable names)
//   eligibleTools — tools that survived hard constraint elimination
//   scoringWeights — weight values from the category's rules.js
//   extraRules    — optional array of {condition, delta, reason} for category-
//                   specific scoring that can't be expressed via best_for/avoid_if
//
// The meeting-tools sections (1, 5, 6) use null-safe field access so they
// gracefully skip for categories that don't define those tool fields.

export function scoreTools(answers, eligibleTools, scoringWeights, extraRules = []) {
  return eligibleTools.map((tool) => {
    const log = [];
    let score = 0;

    // ── 1. Platform fit (meeting tools: meeting_platform + platform_strength) ──
    if (answers.meeting_platform) {
      if (tool.supported_platforms?.includes(answers.meeting_platform)) {
        score += scoringWeights.platform_supported ?? 0;
        log.push(applyDelta(tool, scoringWeights.platform_supported ?? 0, `supports ${fmt(answers.meeting_platform)}`));

        const strength = tool.platform_strength?.[answers.meeting_platform];
        if (strength === "high") {
          score += scoringWeights.platform_strength_high ?? 0;
          log.push(applyDelta(tool, scoringWeights.platform_strength_high ?? 0, `high-strength ${fmt(answers.meeting_platform)} integration`));
        } else if (strength === "medium") {
          score += scoringWeights.platform_strength_medium ?? 0;
          log.push(applyDelta(tool, scoringWeights.platform_strength_medium ?? 0, `medium-strength ${fmt(answers.meeting_platform)} integration`));
        } else if (strength === "low") {
          score += scoringWeights.platform_strength_low ?? 0;
          log.push(applyDelta(tool, scoringWeights.platform_strength_low ?? 0, `low-strength ${fmt(answers.meeting_platform)} integration`));
        }
      }
    }

    // ── 2. Transcript / summary preference (meeting tools) ───────────────────
    if (answers.transcript_preference) {
      if (tool.best_for?.includes(answers.transcript_preference)) {
        score += scoringWeights.transcript_match ?? scoringWeights.best_for_match ?? 0;
        log.push(applyDelta(tool, scoringWeights.transcript_match ?? scoringWeights.best_for_match ?? 0, `best_for matches "${answers.transcript_preference}"`));
      } else if (tool.avoid_if?.includes(answers.transcript_preference)) {
        score += scoringWeights.transcript_mismatch ?? scoringWeights.avoid_if_penalty ?? 0;
        log.push(applyDelta(tool, scoringWeights.transcript_mismatch ?? scoringWeights.avoid_if_penalty ?? 0, `avoid_if flags "${answers.transcript_preference}"`));
      }
    }

    // ── 3. Workflow preference (meeting tools) ───────────────────────────────
    if (answers.workflow_preference) {
      if (tool.best_for?.includes(answers.workflow_preference)) {
        score += scoringWeights.workflow_match ?? scoringWeights.best_for_match ?? 0;
        log.push(applyDelta(tool, scoringWeights.workflow_match ?? scoringWeights.best_for_match ?? 0, `best_for matches "${answers.workflow_preference}"`));
      } else if (tool.avoid_if?.includes(answers.workflow_preference)) {
        score += scoringWeights.workflow_mismatch ?? scoringWeights.avoid_if_penalty ?? 0;
        log.push(applyDelta(tool, scoringWeights.workflow_mismatch ?? scoringWeights.avoid_if_penalty ?? 0, `avoid_if flags "${answers.workflow_preference}"`));
      }
    }

    // ── 4. Team usage (meeting tools) ────────────────────────────────────────
    if (answers.team_usage) {
      if (tool.best_for?.includes(answers.team_usage)) {
        score += scoringWeights.team_match ?? scoringWeights.best_for_match ?? 0;
        log.push(applyDelta(tool, scoringWeights.team_match ?? scoringWeights.best_for_match ?? 0, `best_for matches "${answers.team_usage}"`));
      } else if (tool.avoid_if?.includes(answers.team_usage)) {
        score += scoringWeights.team_mismatch ?? scoringWeights.avoid_if_penalty ?? 0;
        log.push(applyDelta(tool, scoringWeights.team_mismatch ?? scoringWeights.avoid_if_penalty ?? 0, `avoid_if flags "${answers.team_usage}"`));
      }
    }

    // ── 5. Bot preference (meeting tools) ────────────────────────────────────
    if (answers.bot_preference === "strict_no_bots" && !tool.requires_bot) {
      score += scoringWeights.bot_strict_match ?? 0;
      log.push(applyDelta(tool, scoringWeights.bot_strict_match ?? 0, "no bot required — matches strict no-bot preference"));
    } else if (answers.bot_preference === "prefer_no_bots" && tool.requires_bot) {
      score += scoringWeights.bot_soft_mismatch ?? 0;
      log.push(applyDelta(tool, scoringWeights.bot_soft_mismatch ?? 0, "requires bot — soft mismatch with prefer-no-bot preference"));
    } else if (answers.bot_preference === "prefer_no_bots" && !tool.requires_bot) {
      score += scoringWeights.bot_strict_match ?? 0;
      log.push(applyDelta(tool, scoringWeights.bot_strict_match ?? 0, "no bot required — matches preference"));
    } else if (answers.bot_preference === "bots_ok" && tool.requires_bot) {
      score += scoringWeights.bot_ok_match ?? 0;
      log.push(applyDelta(tool, scoringWeights.bot_ok_match ?? 0, "bot is fine — user has no restriction"));
    }

    // ── 6. Privacy preference (meeting tools) ────────────────────────────────
    if (answers.privacy_preference === "local_first") {
      if (tool.local_first) {
        score += scoringWeights.privacy_local_match ?? 0;
        log.push(applyDelta(tool, scoringWeights.privacy_local_match ?? 0, "local-first — matches privacy preference"));
      } else {
        score += scoringWeights.privacy_local_mismatch ?? 0;
        log.push(applyDelta(tool, scoringWeights.privacy_local_mismatch ?? 0, "cloud-based — soft mismatch with local-first preference"));
      }
    }

    // ── 7. Generic best_for / avoid_if (non-meeting categories) ─────────────
    // Scans all remaining answer values against best_for/avoid_if tags.
    // Skips variables already handled above (meeting-specific) to avoid double-scoring.
    const handledVars = new Set([
      "meeting_platform", "transcript_preference", "workflow_preference",
      "team_usage", "bot_preference", "privacy_preference",
    ]);
    for (const [variable, value] of Object.entries(answers)) {
      if (!value || handledVars.has(variable)) continue;
      if (tool.best_for?.includes(value)) {
        score += scoringWeights.best_for_match ?? 2;
        log.push(applyDelta(tool, scoringWeights.best_for_match ?? 2, `best_for matches "${value}" (${variable})`));
      } else if (tool.avoid_if?.includes(value)) {
        score += scoringWeights.avoid_if_penalty ?? -3;
        log.push(applyDelta(tool, scoringWeights.avoid_if_penalty ?? -3, `avoid_if flags "${value}" (${variable})`));
      }
    }

    // ── 8. Free tier bonus (tie-breaker, only when user hasn't said "willing_to_pay")
    // Rationale: if a user explicitly accepts paid tools, having a free tier is
    // neutral — not a positive signal. We only apply the bonus when price
    // sensitivity is present or unknown.
    const userWillingToPay = answers.pricing_pref === "willing_to_pay";
    if (tool.free_tier && !userWillingToPay && (scoringWeights.free_tier_bonus ?? 0) > 0) {
      score += scoringWeights.free_tier_bonus;
      log.push(applyDelta(tool, scoringWeights.free_tier_bonus, "has a free tier"));
    }

    // ── 9. Category-specific extra rules ─────────────────────────────────────
    for (const rule of extraRules) {
      if (rule.condition(answers, tool)) {
        const delta = typeof rule.delta === "function" ? rule.delta(answers, tool) : rule.delta;
        const reason = typeof rule.reason === "function" ? rule.reason(answers, tool) : rule.reason;
        score += delta;
        log.push(applyDelta(tool, delta, reason));
      }
    }

    return { ...tool, score, scoringLog: log };
  });
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function applyDelta(tool, delta, reason) {
  const sign = delta >= 0 ? "+" : "";
  return `${tool.name} ${sign}${delta} — ${reason}`;
}

function fmt(platform) {
  const map = {
    zoom: "Zoom",
    google_meet: "Google Meet",
    microsoft_teams: "Microsoft Teams",
  };
  return map[platform] || platform;
}
