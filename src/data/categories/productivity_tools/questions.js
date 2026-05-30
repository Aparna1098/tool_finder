export const QUESTIONS = [
  {
    id: "q_need",
    text: "What's your main use case?",
    variable: "primary_need",
    options: [
      { label: "Personal to-do lists and tasks", value: "personal_tasks" },
      { label: "Team projects and collaboration", value: "team_projects" },
      {
        label: "Flexible workspace — notes, wikis, databases",
        value: "flexible_workspace",
      },
    ],
    condition: null,
  },
  {
    id: "q_team",
    text: "Is this for you alone or your team?",
    variable: "team_usage",
    options: [
      { label: "Just me", value: "solo" },
      { label: "My team needs it too", value: "team" },
    ],
    condition: null,
  },
  {
    id: "q_platform",
    text: "Which platforms do you need to work on?",
    variable: "platform_pref",
    options: [
      {
        label: "Apple only — Mac, iPhone, iPad",
        value: "apple_only",
        hint: "Opens up Things 3",
      },
      { label: "Cross-platform — Windows, Android, or web too", value: "cross_platform" },
    ],
    condition: null,
  },
  {
    id: "q_auto",
    text: "How important is automation and integrations?",
    variable: "automation_need",
    options: [
      { label: "Not important — I just need a clean tool", value: "not_needed" },
      { label: "Some automation would be useful", value: "some_automation" },
      {
        label: "Heavy automation — I want to build workflows",
        value: "heavy_automation",
        hint: "e.g. auto-assign tasks, trigger actions, Zapier-level power",
      },
    ],
    condition: null,
  },
];
