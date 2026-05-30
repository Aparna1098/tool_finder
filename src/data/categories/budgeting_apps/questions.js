export const QUESTIONS = [
  {
    id: "q_style",
    text: "How do you prefer to manage your budget?",
    variable: "budget_approach",
    options: [
      {
        label: "Zero-based — every dollar gets a job",
        value: "zero_based",
        hint: "Active, intentional budgeting (YNAB-style)",
      },
      {
        label: "Envelope method — allocate to spending categories",
        value: "envelope_method",
        hint: "Manual, structured, no bank sync needed",
      },
      {
        label: "Passive tracking — just show me where my money goes",
        value: "passive_tracking",
        hint: "Connect your bank, let it categorise automatically",
      },
    ],
    condition: null,
  },
  {
    id: "q_bank",
    text: "Are you comfortable linking your bank accounts?",
    variable: "bank_comfort",
    options: [
      {
        label: "Yes — automate everything",
        value: "yes_automate",
        hint: "Transactions import automatically",
      },
      {
        label: "Prefer to enter manually",
        value: "prefer_manual",
        hint: "More control, no account linking required",
      },
    ],
    condition: null,
  },
  {
    id: "q_household",
    text: "Is this for you alone, or do you share finances with a partner?",
    variable: "household_usage",
    options: [
      { label: "Just me", value: "just_me" },
      {
        label: "Shared with a partner or household",
        value: "shared_household",
        hint: "Both of us need to see and enter transactions",
      },
    ],
    condition: null,
  },
  {
    id: "q_platform",
    text: "Which device do you mainly use?",
    variable: "device_platform",
    options: [
      { label: "iPhone / iOS", value: "ios" },
      { label: "Android", value: "android" },
      { label: "Both — or mainly on the web", value: "cross_platform" },
    ],
    condition: null,
  },
  {
    id: "q_features",
    // Only shown when bank sync is OK — manual-entry users don't have access
    // to subscription detection or investment sync features
    text: "Any of these a priority for you?",
    variable: "extra_features",
    options: [
      {
        label: "Track & cancel subscriptions",
        value: "subscription_tracking_bills",
        hint: "See all recurring charges, cancel unwanted ones",
      },
      {
        label: "Investment & net worth tracking",
        value: "investment_tracking",
        hint: "See your full financial picture including portfolios",
      },
      {
        label: "Just budgeting — nothing extra",
        value: "basic_budgeting_only",
      },
    ],
    condition: (answers) => answers.bank_comfort === "yes_automate",
  },
  {
    id: "q_price",
    text: "What's your budget for a budgeting app?",
    variable: "pricing_pref",
    options: [
      { label: "Free only", value: "free_only" },
      { label: "Happy to pay for the right tool", value: "willing_to_pay" },
    ],
    condition: null,
  },
];
