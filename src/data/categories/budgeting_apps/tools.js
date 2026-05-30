// ─── BUDGETING & PERSONAL FINANCE TOOLS ──────────────────────────────────────
//
// Tags used in best_for / avoid_if — must match question answer values:
//   budget_approach:  zero_based | envelope_method | passive_tracking
//   bank_comfort:     yes_automate | prefer_manual
//   device_platform:  ios | android | cross_platform
//   pricing_pref:     free_only | willing_to_pay
//   household_usage:  just_me | shared_household
//   extra_features:   subscription_tracking_bills | investment_tracking | basic_budgeting_only

export const TOOLS = [
  {
    id: "ynab",
    name: "YNAB",
    tagline: "Zero-based budgeting that changes how you think about money",
    category: "budgeting_apps",
    platforms: ["ios", "android", "web"],
    apple_only: false,
    requires_bank_sync: false,
    free_tier: false,
    pricing_model: "subscription",
    best_for: [
      "zero_based", "willing_to_pay", "prefer_manual",
      "shared_household", "just_me",
    ],
    avoid_if: ["passive_tracking", "free_only", "subscription_tracking_bills"],
    strengths: [
      "The gold standard for zero-based, intentional budgeting",
      "Works with or without bank sync — manual entry fully supported",
      "Strong community, live workshops, and free budgeting courses",
      "Powerful reporting: net worth, age of money, spending trends",
      "Excellent for couples and households with shared budgets",
    ],
    tradeoffs: [
      "Subscription required (~$14.99/month or $99/year) — no free tier after trial",
      "Requires deliberate, active engagement — not a passive tool",
      "Significant setup time and learning curve",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://ynab.com",
        claim: "Zero-based budgeting app for iOS, Android, and web; subscription-based",
        confidence: 0.97,
      },
    ],
    confidence_score: 0.95,
  },

  {
    id: "monarch",
    name: "Monarch Money",
    tagline: "Modern, comprehensive budgeting with powerful bank sync",
    category: "budgeting_apps",
    platforms: ["ios", "android", "web"],
    apple_only: false,
    requires_bank_sync: true,
    free_tier: false,
    pricing_model: "subscription",
    best_for: [
      "passive_tracking", "willing_to_pay", "cross_platform",
      "shared_household", "investment_tracking",
    ],
    avoid_if: ["free_only", "prefer_manual", "zero_based"],
    strengths: [
      "The most polished modern replacement for Mint",
      "Automatic transaction sync from bank accounts and cards",
      "Comprehensive net worth and investment tracking",
      "Excellent for couples and households — shared accounts built in",
      "Clean, well-designed UI on iOS, Android, and web",
    ],
    tradeoffs: [
      "Subscription required (~$14.99/month or $99.99/year) — no free tier",
      "Requires linking bank accounts — not for privacy-conscious users",
      "Less opinionated than YNAB — passive by default",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://monarchmoney.com",
        claim: "Comprehensive budgeting with bank sync for iOS, Android, and web",
        confidence: 0.93,
      },
    ],
    confidence_score: 0.88,
  },

  {
    id: "rocket_money",
    name: "Rocket Money",
    tagline: "Passive budgeting with subscription tracking and bill negotiation",
    category: "budgeting_apps",
    platforms: ["ios", "android", "web"],
    apple_only: false,
    requires_bank_sync: true,
    free_tier: true,
    pricing_model: "freemium",
    best_for: [
      "passive_tracking", "yes_automate", "subscription_tracking_bills",
      "willing_to_pay", "just_me",
    ],
    avoid_if: ["prefer_manual", "zero_based", "envelope_method"],
    strengths: [
      "Automatically detects and tracks all your subscriptions",
      "Can cancel unwanted subscriptions on your behalf",
      "Bill negotiation service — negotiates lower rates with service providers",
      "Passive budgeting with spending insights and alerts",
      "Available on iOS, Android, and web",
    ],
    tradeoffs: [
      "Requires linking bank accounts — not for manual-entry users",
      "Bill negotiation takes a percentage of first year's savings",
      "Not designed for zero-based or envelope budgeting",
      "Best features (premium negotiation, custom budgets) require paid plan",
      "Less comprehensive investment tracking than Monarch",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://rocketmoney.com",
        claim: "Budgeting app with subscription tracking and bill negotiation for iOS, Android, web",
        confidence: 0.92,
      },
    ],
    confidence_score: 0.87,
  },

  {
    id: "pocketguard",
    name: "PocketGuard",
    tagline: "Simple passive budgeting — see what's safe to spend",
    category: "budgeting_apps",
    platforms: ["ios", "android"],
    apple_only: false,
    requires_bank_sync: true,
    free_tier: true,
    pricing_model: "freemium",
    best_for: [
      "passive_tracking", "basic_budgeting_only", "just_me",
    ],
    avoid_if: ["zero_based", "envelope_method", "prefer_manual", "investment_tracking"],
    strengths: [
      "\"In My Pocket\" feature shows exactly how much is safe to spend",
      "Automatic transaction syncing and categorisation",
      "Simple, low-friction UI — minimal setup",
      "Useful free tier for basic tracking",
    ],
    tradeoffs: [
      "Requires bank account linking",
      "Not for zero-based or envelope budgeting approaches",
      "Free plan is limited; most useful features require Plus plan",
      "Less detailed reporting than YNAB or Monarch",
      "No web app — mobile only",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://pocketguard.com",
        claim: "Passive budgeting app for iOS and Android with bank sync and free tier",
        confidence: 0.90,
      },
    ],
    confidence_score: 0.85,
  },

  {
    id: "goodbudget",
    name: "Goodbudget",
    tagline: "Digital envelope budgeting — no bank sync, full control",
    category: "budgeting_apps",
    platforms: ["ios", "android", "web"],
    apple_only: false,
    requires_bank_sync: false,
    free_tier: true,
    pricing_model: "freemium",
    best_for: [
      "envelope_method", "prefer_manual", "free_only",
      "shared_household", "just_me", "basic_budgeting_only",
    ],
    avoid_if: ["passive_tracking", "subscription_tracking_bills", "investment_tracking"],
    strengths: [
      "Classic envelope budgeting method — allocate money before spending",
      "No bank account linking required — privacy-friendly",
      "Shared household budgets across multiple devices",
      "Free tier available with 10 envelopes",
      "Available on iOS, Android, and web",
    ],
    tradeoffs: [
      "Manual entry only — no automatic transaction import",
      "Not a passive tracking tool",
      "Free tier limited to 10 envelopes; unlimited requires Plus plan",
      "No investment or net worth tracking",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://goodbudget.com",
        claim: "Envelope budgeting app for iOS, Android, and web; manual entry, no bank sync",
        confidence: 0.95,
      },
    ],
    confidence_score: 0.90,
  },

  {
    id: "copilot",
    name: "Copilot",
    tagline: "Premium AI-powered budgeting for Apple users",
    category: "budgeting_apps",
    platforms: ["ios"],
    apple_only: true,
    requires_bank_sync: true,
    free_tier: false,
    pricing_model: "subscription",
    best_for: [
      "passive_tracking", "willing_to_pay",
      "just_me", "investment_tracking",
    ],
    avoid_if: ["free_only", "prefer_manual", "android", "shared_household"],
    strengths: [
      "Best-in-class UI design — widely praised for visual clarity",
      "AI-powered transaction categorisation that learns your habits",
      "Detailed spending insights and investment portfolio tracking",
      "Excellent Apple Watch and widget support",
      "Net worth tracking across all accounts",
    ],
    tradeoffs: [
      "iOS and macOS only — no Android version",
      "Subscription required (~$13/month) — no free tier",
      "Requires bank account linking",
      "Not designed for zero-based or manual budgeting",
      "Limited household/couple sharing compared to Monarch",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://copilot.money",
        claim: "AI-powered budgeting app for iOS and Mac, subscription-based, bank sync required",
        confidence: 0.90,
      },
    ],
    confidence_score: 0.85,
  },
];
