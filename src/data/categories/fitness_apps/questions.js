export const QUESTIONS = [
  {
    id: "q_focus",
    text: "What are you mainly trying to track?",
    variable: "tracking_focus",
    options: [
      { label: "Gym & strength workouts", value: "gym_workouts" },
      { label: "Daily habits & routines", value: "daily_habits" },
      { label: "Both — gym and habits", value: "both" },
    ],
    condition: null,
  },
  {
    id: "q_complexity",
    text: "What kind of experience do you want?",
    variable: "complexity_pref",
    options: [
      { label: "Simple logging — fast, minimal friction", value: "minimal_logging" },
      {
        label: "Guided workouts — tell me what to do",
        value: "guided_workouts",
        hint: "AI or plan-based workout generation",
      },
      { label: "Deep analytics — I want to track everything", value: "detailed_analytics" },
    ],
    condition: null,
  },
  {
    id: "q_device",
    text: "Which devices do you use?",
    variable: "device_platform",
    options: [
      { label: "iPhone / iOS", value: "ios" },
      { label: "Android", value: "android" },
      { label: "Both iOS and Android", value: "both_platforms" },
    ],
    condition: null,
  },
  {
    id: "q_price",
    text: "What's your budget for a tracking app?",
    variable: "pricing_pref",
    options: [
      { label: "Free only", value: "free_only" },
      { label: "Happy to pay for the right tool", value: "willing_to_pay" },
    ],
    condition: null,
  },
];
