// ─── FITNESS & HABIT TRACKER TOOLS ───────────────────────────────────────────
//
// Field notes:
//   platforms    → ["ios", "android", "web"] — actual device platforms
//   tracking_focus → primary tracking type (used in reasoning text)
//   free_tier    → true if a genuinely usable free plan exists
//   best_for     → tags that match question answer values
//   avoid_if     → tags that indicate a poor fit

export const TOOLS = [
  {
    id: "strong",
    name: "Strong",
    tagline: "The cleanest gym log on mobile",
    category: "fitness_apps",
    platforms: ["ios", "android"],
    tracking_focus: "gym",
    free_tier: true,
    pricing_model: "freemium",
    best_for: ["gym_workouts", "minimal_logging", "willing_to_pay"],
    avoid_if: ["daily_habits", "guided_workouts", "detailed_analytics"],
    strengths: [
      "Extremely clean, distraction-free logging UI",
      "Fast workout entry with rest timers built in",
      "Tracks 1-rep max, volume, and personal records automatically",
      "Active community sharing routines",
      "Available on iOS and Android",
    ],
    tradeoffs: [
      "Not designed for habit tracking — gym only",
      "No AI-generated workout plans",
      "Advanced analytics and iCloud sync require paid plan",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://strongapp.io",
        claim: "Workout tracker for iOS and Android with free and paid tiers",
        confidence: 0.95,
      },
    ],
    confidence_score: 0.90,
  },

  {
    id: "hevy",
    name: "Hevy",
    tagline: "Gym tracker with a social feed and shareable routines",
    category: "fitness_apps",
    platforms: ["ios", "android"],
    tracking_focus: "gym",
    free_tier: true,
    pricing_model: "freemium",
    best_for: ["gym_workouts", "minimal_logging"],
    avoid_if: ["daily_habits", "guided_workouts"],
    strengths: [
      "Social feed to follow and share workouts with friends",
      "Clean logging UI with exercise history and PRs",
      "Large community-created routine library",
      "Available on iOS and Android",
      "Genuinely useful free tier",
    ],
    tradeoffs: [
      "Not designed for habit tracking — gym focus only",
      "No AI-generated workout plans",
      "Advanced analytics require Hevy Pro",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://hevyapp.com",
        claim: "Workout tracker for iOS and Android with social features",
        confidence: 0.93,
      },
    ],
    confidence_score: 0.88,
  },

  {
    id: "fitbod",
    name: "Fitbod",
    tagline: "AI-generated workouts that adapt to your recovery",
    category: "fitness_apps",
    platforms: ["ios", "android"],
    tracking_focus: "gym",
    free_tier: false,
    pricing_model: "subscription",
    best_for: ["gym_workouts", "guided_workouts", "detailed_analytics", "willing_to_pay"],
    avoid_if: ["daily_habits", "free_only", "minimal_logging"],
    strengths: [
      "AI generates personalized workouts based on muscle recovery data",
      "Adapts automatically if you skip exercises or add equipment",
      "Detailed muscle group analytics and fatigue tracking",
      "Available on iOS and Android",
      "Great for people who don't want to plan their own workouts",
    ],
    tradeoffs: [
      "Subscription required — no meaningful free tier",
      "Not useful for habit tracking",
      "AI suggestions can feel repetitive over time for advanced lifters",
      "Best value for beginners and intermediate lifters",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://fitbod.me",
        claim: "AI workout generator for iOS and Android, subscription-based",
        confidence: 0.95,
      },
    ],
    confidence_score: 0.90,
  },

  {
    id: "jefit",
    name: "Jefit",
    tagline: "Large exercise database with community workout plans",
    category: "fitness_apps",
    platforms: ["ios", "android", "web"],
    tracking_focus: "gym",
    free_tier: true,
    pricing_model: "freemium",
    best_for: ["gym_workouts", "detailed_analytics", "willing_to_pay"],
    avoid_if: ["daily_habits", "minimal_logging"],
    strengths: [
      "Massive exercise library with animated demonstrations",
      "Large library of community-created workout plans",
      "Web app available in addition to iOS and Android",
      "Body measurements and progress photo tracking",
      "Detailed workout analytics and progress charts",
    ],
    tradeoffs: [
      "UI is more complex than Strong or Hevy",
      "Not for habit tracking — gym-focused",
      "Free tier is limited; best features require Elite plan",
      "App can feel dated compared to newer competitors",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://jefit.com",
        claim: "Workout tracker with web, iOS, and Android access and large exercise database",
        confidence: 0.92,
      },
    ],
    confidence_score: 0.85,
  },

  {
    id: "habitica",
    name: "Habitica",
    tagline: "Turn your habits and tasks into an RPG adventure",
    category: "fitness_apps",
    platforms: ["ios", "android", "web"],
    tracking_focus: "habits",
    free_tier: true,
    pricing_model: "freemium",
    best_for: ["daily_habits", "both"],
    avoid_if: ["gym_workouts", "guided_workouts", "detailed_analytics"],
    strengths: [
      "Gamified habit tracking — level up your character by completing habits",
      "Built-in social/party system for group accountability",
      "Web app + iOS and Android",
      "Tracks both habits and daily tasks",
      "Generous free tier",
    ],
    tradeoffs: [
      "Not designed for gym workout tracking",
      "Gamification is polarising — many find it distracting",
      "No fitness analytics or workout-specific features",
      "Learning curve for the RPG mechanics",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://habitica.com",
        claim: "Gamified habit and task tracker for iOS, Android, and web",
        confidence: 0.95,
      },
    ],
    confidence_score: 0.90,
  },

  {
    id: "streaks",
    name: "Streaks",
    tagline: "Beautiful habit tracking built for Apple devices",
    category: "fitness_apps",
    platforms: ["ios"],
    tracking_focus: "habits",
    free_tier: false,
    pricing_model: "one_time",
    best_for: ["daily_habits", "minimal_logging", "willing_to_pay"],
    avoid_if: ["gym_workouts", "guided_workouts", "detailed_analytics", "free_only"],
    strengths: [
      "Best-in-class Apple-native UI — clean, minimal, beautiful",
      "Apple Watch integration with complications",
      "Siri Shortcuts support for hands-free habit logging",
      "One-time purchase — no subscription",
      "Syncs across iPhone, iPad, Mac, and Apple Watch",
    ],
    tradeoffs: [
      "iOS and macOS only — no Android version",
      "Limited to tracking up to 12 habits",
      "No gym workout tracking",
      "No social or community features",
      "No web app",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://streaksapp.com",
        claim: "iOS/macOS habit tracker, one-time purchase, Apple Watch support",
        confidence: 0.95,
      },
    ],
    confidence_score: 0.92,
  },

  {
    id: "loop_habit_tracker",
    name: "Loop Habit Tracker",
    tagline: "Free, open-source habit tracking for Android",
    category: "fitness_apps",
    platforms: ["android"],
    tracking_focus: "habits",
    free_tier: true,
    pricing_model: "free",
    best_for: ["daily_habits", "minimal_logging", "free_only"],
    avoid_if: ["gym_workouts", "guided_workouts"],
    strengths: [
      "Completely free — open source with no paid tier",
      "No ads, no tracking, no account required",
      "Clean detailed statistics: streaks, scores, heatmaps",
      "Offline-first, privacy-friendly",
      "Lightweight and battery-efficient",
    ],
    tradeoffs: [
      "Android only — no iOS version",
      "No gym workout tracking features",
      "No social or community features",
      "Less polished UI than Streaks",
      "Minimal support for shared habits or accountability",
    ],
    evidence: [
      {
        source: "official_site",
        url: "https://loophabits.org",
        claim: "Open-source Android habit tracker, completely free with no ads",
        confidence: 0.95,
      },
    ],
    confidence_score: 0.92,
  },
];
