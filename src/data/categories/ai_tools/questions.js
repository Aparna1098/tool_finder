export const QUESTIONS = [
  {
    id: "q_use",
    text: "What's your primary use case?",
    variable: "primary_use",
    options: [
      { label: "Writing and editing", value: "writing_editing" },
      { label: "Research and fact-checking", value: "research_search" },
      { label: "Coding help", value: "coding_help" },
      { label: "General chat and brainstorming", value: "general_chat" },
    ],
    condition: null,
  },
  {
    id: "q_quality",
    text: "What matters more to you?",
    variable: "quality_pref",
    options: [
      {
        label: "Accuracy and reasoning quality",
        value: "accuracy_first",
        hint: "Worth a slower or more limited response",
      },
      { label: "Speed and convenience", value: "speed_matters" },
      { label: "Both matter equally", value: "balanced" },
    ],
    condition: null,
  },
  {
    id: "q_integrations",
    text: "Do you need it to integrate with your other tools?",
    variable: "integration_need",
    options: [
      { label: "No — a standalone chat window is fine", value: "standalone_fine" },
      { label: "Some integrations would help", value: "some_integrations" },
      {
        label: "Deep integrations — I need it inside my workflow",
        value: "deep_integrations",
        hint: "e.g. inside Notion, your IDE, or your CRM",
      },
    ],
    condition: null,
  },
  {
    id: "q_price",
    text: "What's your budget?",
    variable: "pricing_pref",
    options: [
      { label: "Free only", value: "free_only" },
      { label: "Happy to pay for higher quality", value: "willing_to_pay" },
    ],
    condition: null,
  },
];
