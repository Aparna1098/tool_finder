// ─── TOOL SCHEMA ──────────────────────────────────────────────────────────────
//
// Each tool entry is a self-contained record.
// Scoring engines read: supported_platforms, platform_strength, requires_bot,
//   best_for, avoid_if, local_first, free_tier.
// Reasoning engines read: strengths, tradeoffs, evidence, confidence_score.
// UI reads: name, tagline, pricing_model.
//
// Evidence entries document the source of each factual claim so scores are
// traceable and tool data can be updated without touching logic.

export const TOOLS = [
  // ─── FATHOM ───────────────────────────────────────────────────────────────
  {
    id: "fathom",
    name: "Fathom",
    tagline: "Native Zoom summaries, zero setup, no bot",
    category: "meeting_note_taker",

    supported_platforms: ["zoom", "google_meet", "microsoft_teams"],
    platform_strength: {
      zoom: "high",
      google_meet: "medium",
      microsoft_teams: "low",
    },

    requires_bot: false,
    local_first: false,

    best_for: ["summaries_only", "simple_notes", "solo"],
    avoid_if: ["searchable_knowledge_base", "full_transcripts", "team"],

    strengths: [
      "Free forever for Zoom users — no credit card required",
      "Native Zoom SDK integration: no bot joins the call",
      "Clean, concise AI summaries praised for readability",
      "Instant setup — under 5 minutes from sign-up to recording",
      "Low cognitive overhead — minimal UI, minimal decisions",
    ],
    tradeoffs: [
      "Microsoft Teams integration is notably weaker than Zoom",
      "Not designed for verbatim transcript workflows",
      "Team collaboration and sharing requires a paid plan",
      "Cross-meeting search is limited compared to Fireflies or Otter",
      "Primarily optimised for Zoom; other platforms are secondary",
    ],

    pricing_model: "freemium",
    free_tier: true,

    evidence: [
      {
        source: "official_site",
        url: "https://fathom.video",
        claim: "Free forever for individual Zoom users with AI meeting summaries",
        confidence: 0.97,
      },
      {
        source: "official_docs",
        url: "https://fathom.video/integrations",
        claim: "Uses native Zoom SDK — no meeting bot participant required for Zoom",
        confidence: 0.95,
      },
      {
        source: "review_site",
        url: "https://g2.com/products/fathom",
        claim: "Summaries praised for quality; Teams support rated as secondary",
        confidence: 0.85,
      },
    ],
    confidence_score: 0.93,
  },

  // ─── OTTER.AI ─────────────────────────────────────────────────────────────
  {
    id: "otter_ai",
    name: "Otter.ai",
    tagline: "Real-time transcription powerhouse with team workspaces",
    category: "meeting_note_taker",

    supported_platforms: ["zoom", "google_meet", "microsoft_teams"],
    platform_strength: {
      zoom: "high",
      google_meet: "high",
      microsoft_teams: "high",
    },

    requires_bot: true,
    local_first: false,

    best_for: ["full_transcripts", "team", "action_items"],
    avoid_if: ["simple_notes"],

    strengths: [
      "Best-in-class real-time live transcription",
      "Strong team workspace: shared notes, comments, highlights",
      "Automatic action item and task detection",
      "Works uniformly well across Zoom, Meet, and Teams",
      "OtterPilot joins and transcribes in real time",
    ],
    tradeoffs: [
      "OtterPilot joins as a visible bot participant",
      "Free plan limited to 300 minutes per month",
      "Summary quality is solid but less polished than Fathom",
      "Can feel heavy for solo users who only need quick notes",
      "Transcript accuracy can dip with heavy accents or crosstalk",
    ],

    pricing_model: "freemium",
    free_tier: true,

    evidence: [
      {
        source: "official_site",
        url: "https://otter.ai",
        claim: "OtterPilot joins Zoom, Teams, and Meet meetings to transcribe in real time",
        confidence: 0.97,
      },
      {
        source: "official_docs",
        url: "https://otter.ai/team",
        claim: "Team workspace with shared notes, highlights, and action items",
        confidence: 0.95,
      },
      {
        source: "review_site",
        url: "https://g2.com/products/otter-ai",
        claim: "Rated highly for transcription accuracy; bot presence noted in reviews",
        confidence: 0.87,
      },
    ],
    confidence_score: 0.94,
  },

  // ─── FIREFLIES.AI ─────────────────────────────────────────────────────────
  {
    id: "fireflies_ai",
    name: "Fireflies.ai",
    tagline: "Meeting intelligence and searchable knowledge base for teams",
    category: "meeting_note_taker",

    supported_platforms: ["zoom", "google_meet", "microsoft_teams"],
    platform_strength: {
      zoom: "high",
      google_meet: "high",
      microsoft_teams: "high",
    },

    requires_bot: true,
    local_first: false,

    best_for: ["full_transcripts", "team", "searchable_knowledge_base", "action_items"],
    avoid_if: ["simple_notes", "solo"],

    strengths: [
      "AskFred AI search across all past meeting transcripts",
      "Deep CRM integrations (Salesforce, HubSpot, Pipedrive)",
      "Topic tracker and conversation intelligence",
      "Supports Zoom, Meet, Teams, Webex, BlueJeans, and more",
      "Strong team analytics: talk time, sentiment, topics",
    ],
    tradeoffs: [
      "Fred bot always joins as a visible meeting participant",
      "Can feel complex for users who just want simple notes",
      "Free plan limits transcript exports and search history",
      "Heavy feature set has a learning curve for new users",
      "Less suited for solo or privacy-conscious users",
    ],

    pricing_model: "freemium",
    free_tier: true,

    evidence: [
      {
        source: "official_site",
        url: "https://fireflies.ai",
        claim: "Fred bot joins and records across all major platforms including Zoom, Teams, Meet, Webex",
        confidence: 0.97,
      },
      {
        source: "official_docs",
        url: "https://fireflies.ai/integrations",
        claim: "Integrates with Salesforce, HubSpot, Pipedrive, Slack, and 40+ tools",
        confidence: 0.95,
      },
      {
        source: "review_site",
        url: "https://g2.com/products/fireflies-ai",
        claim: "AskFred search highly rated; bot presence a common concern",
        confidence: 0.88,
      },
    ],
    confidence_score: 0.93,
  },

  // ─── GRAIN ────────────────────────────────────────────────────────────────
  {
    id: "grain",
    name: "Grain",
    tagline: "Video highlights and deal intelligence for revenue teams",
    category: "meeting_note_taker",

    supported_platforms: ["zoom", "google_meet", "microsoft_teams"],
    platform_strength: {
      zoom: "high",
      google_meet: "medium",
      microsoft_teams: "low",
    },

    requires_bot: true,
    local_first: false,

    best_for: ["full_transcripts", "team", "action_items"],
    avoid_if: ["simple_notes", "solo"],

    strengths: [
      "Best-in-class video clip creation for key moments",
      "Built-in sales coaching and deal intelligence features",
      "Shareable highlight reels for async review",
      "Strong Zoom integration with native-feeling UX",
      "Useful for customer-facing teams (sales, CS, support)",
    ],
    tradeoffs: [
      "Primarily optimised for Zoom; Teams support is limited",
      "Most valuable for sales/customer-facing teams — niche fit",
      "Less suitable for purely internal meetings or solo use",
      "Bot joins as a participant",
      "Clip-centric workflow may feel overkill for general use",
    ],

    pricing_model: "freemium",
    free_tier: true,

    evidence: [
      {
        source: "official_site",
        url: "https://grain.com",
        claim: "Video highlight clips, AI notes, and deal intelligence — primarily Zoom-focused",
        confidence: 0.93,
      },
      {
        source: "official_docs",
        url: "https://grain.com/integrations",
        claim: "Zoom integration is native; Teams and Meet supported via bot",
        confidence: 0.88,
      },
    ],
    confidence_score: 0.87,
  },

  // ─── GRANOLA ──────────────────────────────────────────────────────────────
  {
    id: "granola",
    name: "Granola",
    tagline: "Local AI notes from system audio — no bot, any platform",
    category: "meeting_note_taker",

    // Works via system audio capture on macOS — not tied to a specific platform
    supported_platforms: ["zoom", "google_meet", "microsoft_teams"],
    platform_strength: {
      zoom: "high",
      google_meet: "high",
      microsoft_teams: "high",
    },

    requires_bot: false,
    local_first: true,

    best_for: ["summaries_only", "simple_notes", "solo"],
    avoid_if: ["searchable_knowledge_base", "team"],

    strengths: [
      "No bot — captures audio at the OS level via macOS app",
      "Works with any meeting platform (Zoom, Meet, Teams, in-person)",
      "Minimal, distraction-free UI focused on writing notes",
      "AI enhances your brief notes into structured summaries",
      "Privacy-conscious: processing can stay local",
    ],
    tradeoffs: [
      "macOS only — Windows users cannot use Granola",
      "Not designed for team sharing or collaboration",
      "Less powerful search compared to Fireflies or Otter",
      "No native action item extraction or CRM integration",
      "Relies on you jotting brief notes during the meeting",
    ],

    pricing_model: "freemium",
    free_tier: true,

    evidence: [
      {
        source: "official_site",
        url: "https://granola.so",
        claim: "macOS app that captures system audio — no bot required, works across all platforms",
        confidence: 0.92,
      },
      {
        source: "reddit",
        url: "https://reddit.com/r/productivity/granola_review",
        claim: "Frequently cited as the best no-bot, privacy-first option for Mac users",
        confidence: 0.78,
      },
    ],
    confidence_score: 0.85,
  },

  // ─── TL;DV ────────────────────────────────────────────────────────────────
  {
    id: "tldv",
    name: "tl;dv",
    tagline: "Free recording and AI notes with async clip sharing",
    category: "meeting_note_taker",

    supported_platforms: ["zoom", "google_meet", "microsoft_teams"],
    platform_strength: {
      zoom: "high",
      google_meet: "high",
      microsoft_teams: "medium",
    },

    requires_bot: true,
    local_first: false,

    best_for: ["full_transcripts", "summaries_only", "team", "simple_notes"],
    avoid_if: [],

    strengths: [
      "Generous free tier: unlimited recordings and transcripts",
      "Strong on both Zoom and Google Meet",
      "Timestamped clips for async sharing and reviews",
      "Clean, approachable UI — low learning curve",
      "AI-generated meeting summaries and action items",
    ],
    tradeoffs: [
      "Bot joins as a meeting participant",
      "Teams support was added later — slightly less polished than Zoom/Meet",
      "Advanced features (revenue intelligence) require paid plan",
      "Less powerful search compared to Fireflies",
      "Clip-sharing workflow may feel unnecessary for internal teams",
    ],

    pricing_model: "freemium",
    free_tier: true,

    evidence: [
      {
        source: "official_site",
        url: "https://tldv.io",
        claim: "Free plan includes unlimited recordings and AI-generated meeting notes",
        confidence: 0.95,
      },
      {
        source: "official_docs",
        url: "https://tldv.io/integrations",
        claim: "Supports Zoom, Google Meet, and Microsoft Teams; Zoom and Meet are strongest",
        confidence: 0.90,
      },
    ],
    confidence_score: 0.88,
  },

  // ─── AVOMA ────────────────────────────────────────────────────────────────
  {
    id: "avoma",
    name: "Avoma",
    tagline: "Enterprise conversation intelligence and revenue insights",
    category: "meeting_note_taker",

    supported_platforms: ["zoom", "google_meet", "microsoft_teams"],
    platform_strength: {
      zoom: "high",
      google_meet: "high",
      microsoft_teams: "high",
    },

    requires_bot: true,
    local_first: false,

    best_for: ["full_transcripts", "team", "searchable_knowledge_base", "action_items"],
    avoid_if: ["simple_notes", "solo"],

    strengths: [
      "Comprehensive conversation intelligence for revenue teams",
      "Deep CRM sync (Salesforce, HubSpot, Pipedrive)",
      "Meeting scorecards and coaching workflows",
      "Agenda templates and pre/post meeting workflows",
      "Strong cross-platform support for Zoom, Meet, and Teams",
    ],
    tradeoffs: [
      "No meaningful free tier — designed for paid enterprise use",
      "Significant overkill for solo users or simple note-taking needs",
      "Bot joins as a participant",
      "Pricing is on the higher end compared to most competitors",
      "Setup and configuration takes more time than lighter tools",
    ],

    pricing_model: "subscription",
    free_tier: false,

    evidence: [
      {
        source: "official_site",
        url: "https://avoma.com",
        claim: "AI-powered meeting assistant and conversation intelligence platform for revenue teams",
        confidence: 0.95,
      },
      {
        source: "official_docs",
        url: "https://avoma.com/integrations",
        claim: "Integrates with Zoom, Meet, Teams, and major CRM platforms",
        confidence: 0.93,
      },
    ],
    confidence_score: 0.90,
  },

  // ─── KRISP ────────────────────────────────────────────────────────────────
  {
    id: "krisp",
    name: "Krisp",
    tagline: "Noise cancellation first, AI meeting notes second",
    category: "meeting_note_taker",

    // Works via OS-level audio filtering — platform agnostic
    supported_platforms: ["zoom", "google_meet", "microsoft_teams"],
    platform_strength: {
      zoom: "medium",
      google_meet: "medium",
      microsoft_teams: "medium",
    },

    requires_bot: false,
    local_first: false,

    best_for: ["summaries_only", "simple_notes", "solo"],
    avoid_if: ["searchable_knowledge_base", "full_transcripts", "action_items"],

    strengths: [
      "No bot — captures audio at the OS/app level",
      "Industry-leading background noise and echo cancellation",
      "Platform-agnostic: works with any meeting software",
      "AI meeting notes added as a native feature",
      "Good choice if you already use Krisp for noise cancellation",
    ],
    tradeoffs: [
      "Meeting notes are a secondary feature, not Krisp's core strength",
      "Note quality lags behind purpose-built tools like Otter or Fathom",
      "Limited team collaboration or note-sharing features",
      "No action item extraction or CRM integration",
      "Best value when noise cancellation is the primary need",
    ],

    pricing_model: "freemium",
    free_tier: true,

    evidence: [
      {
        source: "official_site",
        url: "https://krisp.ai",
        claim: "AI noise cancellation app with built-in meeting notes; no bot required",
        confidence: 0.95,
      },
      {
        source: "official_docs",
        url: "https://krisp.ai/meeting-notes",
        claim: "Meeting notes feature works by capturing system audio — platform agnostic",
        confidence: 0.88,
      },
    ],
    confidence_score: 0.84,
  },

  // ─── MEETGEEK ─────────────────────────────────────────────────────────────
  {
    id: "meetgeek",
    name: "MeetGeek",
    tagline: "Structured notes, meeting templates, and team analytics",
    category: "meeting_note_taker",

    supported_platforms: ["zoom", "google_meet", "microsoft_teams"],
    platform_strength: {
      zoom: "high",
      google_meet: "high",
      microsoft_teams: "high",
    },

    requires_bot: true,
    local_first: false,

    best_for: ["summaries_only", "full_transcripts", "team", "action_items"],
    avoid_if: ["simple_notes"],

    strengths: [
      "Strong meeting template library for structured note formats",
      "Meeting analytics dashboard: talk time, sentiment, topics",
      "Solid cross-platform support across Zoom, Meet, Teams",
      "Automatic highlight extraction and action item detection",
      "Clean UI — easier to onboard than Fireflies or Avoma",
    ],
    tradeoffs: [
      "Bot joins as a meeting participant",
      "Free plan limits monthly minutes",
      "Less well-known than Otter or Fireflies — smaller community",
      "Search capabilities less powerful than Fireflies",
      "Analytics features more useful for teams than solo users",
    ],

    pricing_model: "freemium",
    free_tier: true,

    evidence: [
      {
        source: "official_site",
        url: "https://meetgeek.ai",
        claim: "AI meeting assistant with templates, analytics, and cross-platform bot support",
        confidence: 0.90,
      },
      {
        source: "official_docs",
        url: "https://meetgeek.ai/integrations",
        claim: "Integrates with Zoom, Google Meet, Microsoft Teams, and Calendar apps",
        confidence: 0.88,
      },
    ],
    confidence_score: 0.83,
  },

  // ─── SUPERNORMAL ──────────────────────────────────────────────────────────
  {
    id: "supernormal",
    name: "Supernormal",
    tagline: "Clean, simple AI notes that stay out of your way",
    category: "meeting_note_taker",

    supported_platforms: ["zoom", "google_meet", "microsoft_teams"],
    platform_strength: {
      zoom: "high",
      google_meet: "high",
      microsoft_teams: "high",
    },

    requires_bot: true,
    local_first: false,

    best_for: ["summaries_only", "simple_notes", "team", "action_items"],
    avoid_if: ["full_transcripts", "searchable_knowledge_base"],

    strengths: [
      "Clean, minimal output — no cognitive overload",
      "Generous free tier across all platforms",
      "Solid cross-platform support: Zoom, Meet, Teams",
      "Easy to share notes with teammates",
      "Automatic action items without complex setup",
    ],
    tradeoffs: [
      "Notetaker bot joins as a participant",
      "Not suited for users needing full verbatim transcripts",
      "Limited search and knowledge base capabilities",
      "Less powerful for advanced workflows like CRM sync or coaching",
      "Smaller feature set — by design, but may feel limited for power users",
    ],

    pricing_model: "freemium",
    free_tier: true,

    evidence: [
      {
        source: "official_site",
        url: "https://supernormal.com",
        claim: "AI note-taker for Zoom, Google Meet, and Teams with clean summaries and action items",
        confidence: 0.92,
      },
      {
        source: "review_site",
        url: "https://g2.com/products/supernormal",
        claim: "Frequently praised for simplicity; bot presence and limited search noted as limitations",
        confidence: 0.82,
      },
    ],
    confidence_score: 0.85,
  },
];
