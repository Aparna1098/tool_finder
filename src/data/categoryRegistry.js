// ─── CATEGORY REGISTRY ────────────────────────────────────────────────────────
//
// Single source of truth for all available categories.
// Static imports mean everything is bundled at build time — no dynamic loading
// needed for this scale (5 categories, all data fits comfortably in one bundle).

import { TOOLS as meetingTools } from "./categories/ai_meeting_tools/tools";
import { QUESTIONS as meetingQuestions } from "./categories/ai_meeting_tools/questions";
import {
  SCORING_WEIGHTS as meetingWeights,
  HARD_CONSTRAINTS as meetingConstraints,
  SCORING_RULES as meetingRules,
} from "./categories/ai_meeting_tools/rules";

import { TOOLS as fitnessTools } from "./categories/fitness_apps/tools";
import { QUESTIONS as fitnessQuestions } from "./categories/fitness_apps/questions";
import {
  SCORING_WEIGHTS as fitnessWeights,
  HARD_CONSTRAINTS as fitnessConstraints,
  SCORING_RULES as fitnessRules,
} from "./categories/fitness_apps/rules";

import { TOOLS as productivityTools } from "./categories/productivity_tools/tools";
import { QUESTIONS as productivityQuestions } from "./categories/productivity_tools/questions";
import {
  SCORING_WEIGHTS as productivityWeights,
  HARD_CONSTRAINTS as productivityConstraints,
  SCORING_RULES as productivityRules,
} from "./categories/productivity_tools/rules";

import { TOOLS as budgetingTools } from "./categories/budgeting_apps/tools";
import { QUESTIONS as budgetingQuestions } from "./categories/budgeting_apps/questions";
import {
  SCORING_WEIGHTS as budgetingWeights,
  HARD_CONSTRAINTS as budgetingConstraints,
  SCORING_RULES as budgetingRules,
} from "./categories/budgeting_apps/rules";

import { TOOLS as aiTools } from "./categories/ai_tools/tools";
import { QUESTIONS as aiQuestions } from "./categories/ai_tools/questions";
import {
  SCORING_WEIGHTS as aiWeights,
  HARD_CONSTRAINTS as aiConstraints,
  SCORING_RULES as aiRules,
} from "./categories/ai_tools/rules";

// ─── CATEGORY MAP ─────────────────────────────────────────────────────────────

const CATEGORIES = {
  ai_meeting_tools: {
    id: "ai_meeting_tools",
    label: "AI Meeting Note-Takers",
    emoji: "📝",
    description: "Record, transcribe, and summarise your meetings",
    intro:
      "Got it — you're looking for an AI meeting note-taking tool. I'll narrow this down in about 30 seconds.",
    tools: meetingTools,
    questions: meetingQuestions,
    scoringWeights: meetingWeights,
    hardConstraints: meetingConstraints,
    scoringRules: meetingRules,
    // Adaptive question count config:
    // Platform + bot preference are highly differentiating — 3 questions usually enough.
    minQuestions: 3,
    earlyExitGap: 7,
  },

  fitness_apps: {
    id: "fitness_apps",
    label: "Fitness & Habit Trackers",
    emoji: "💪",
    description: "Track gym workouts, daily habits, and routines",
    intro:
      "Got it — you're looking for a fitness or habit tracking app. A few quick questions.",
    tools: fitnessTools,
    questions: fitnessQuestions,
    scoringWeights: fitnessWeights,
    hardConstraints: fitnessConstraints,
    scoringRules: fitnessRules,
    // Gym vs. habits is immediately decisive; platform eliminates fast.
    minQuestions: 2,
    earlyExitGap: 6,
  },

  productivity_tools: {
    id: "productivity_tools",
    label: "Productivity & Task Managers",
    emoji: "✅",
    description: "Organise tasks, projects, and knowledge",
    intro:
      "Got it — you're looking for a productivity or task management tool. Let me help you find the right one.",
    tools: productivityTools,
    questions: productivityQuestions,
    scoringWeights: productivityWeights,
    hardConstraints: productivityConstraints,
    scoringRules: productivityRules,
    // Apple-only vs. cross-platform is a hard constraint that simplifies fast.
    minQuestions: 2,
    earlyExitGap: 7,
  },

  budgeting_apps: {
    id: "budgeting_apps",
    label: "Budgeting & Finance Apps",
    emoji: "💰",
    description: "Track spending, manage budgets, and save more",
    intro:
      "Got it — you're looking for a budgeting app. I'll narrow this down with a few questions.",
    tools: budgetingTools,
    questions: budgetingQuestions,
    scoringWeights: budgetingWeights,
    hardConstraints: budgetingConstraints,
    scoringRules: budgetingRules,
    // 6 tools with overlapping passive-tracking profiles need more questions
    // before a confident gap emerges. Higher threshold required.
    minQuestions: 4,
    earlyExitGap: 10,
  },

  ai_tools: {
    id: "ai_tools",
    label: "AI Assistants",
    emoji: "🤖",
    description: "Writing, research, coding, and general-purpose AI",
    intro:
      "Got it — you're looking for an AI assistant. Let me help you find the right one for your use case.",
    tools: aiTools,
    questions: aiQuestions,
    scoringWeights: aiWeights,
    hardConstraints: aiConstraints,
    scoringRules: aiRules,
    // Use-case (writing/research/coding) is highly decisive after 2 questions.
    minQuestions: 2,
    earlyExitGap: 7,
  },
};

// ─── EXPORTS ──────────────────────────────────────────────────────────────────

export const ALL_CATEGORIES = Object.values(CATEGORIES);

export function getCategoryConfig(id) {
  return CATEGORIES[id] || null;
}
