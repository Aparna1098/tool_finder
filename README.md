# Tool Finder — Conversational Decision Engine

> A structured decision engine that helps users choose the right software tool through guided questions, deterministic scoring, and explainable recommendations.

**[Live Demo →](https://tool-finder.vercel.app)** &nbsp;|&nbsp; Built with React · Node.js · Anthropic Claude API

---

## What makes this different from a chatbot or filter UI

Most tool comparison experiences are broken: you read 10 blog posts, get 10 different answers, and still feel uncertain. The root problem is that no one is asking the right questions in the right order.

**Tool Finder is not a chatbot.** It doesn't generate answers conversationally. It is a *decision engine* — a system that collects structured user intent, applies deterministic scoring rules, and returns an explainable recommendation with full reasoning transparency.

**It is also not a filter UI.** It doesn't show you a grid of tools to browse. It asks focused questions, eliminates disqualified options as hard constraints (not penalties), scores the rest with weighted preferences, and tells you exactly why a tool won.

---

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    DATA LAYER                           │
│  /data/categories/{category}/                           │
│  ├── tools.js      ← structured tool facts + evidence  │
│  ├── questions.js  ← adaptive interview questions       │
│  └── rules.js      ← weights + hard constraints        │
│  /data/categoryDetector.js  ← keyword classifier       │
│  /data/categoryRegistry.js  ← category index           │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                    LOGIC LAYER                          │
│  decisionEngine.js  ← pipeline orchestrator            │
│  scoringEngine.js   ← weighted numeric scoring         │
│  reasoningEngine.js ← deterministic text generation    │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                     UI LAYER                            │
│  App.js          ← state + flow orchestration          │
│  ChatUI.jsx      ← chat shell + category entry         │
│  ResultCard.jsx  ← recommendation display              │
│  DebugPanel.jsx  ← decision trace viewer               │
└─────────────────────────────────────────────────────────┘
```

**Core rule:** No layer crosses its boundary. Components never score tools. Logic never renders HTML. Data files have no functions.

---

## Decision Pipeline

```
User answers
    │
    ▼
Hard Constraints  →  Eliminate disqualified tools (binary, not penalties)
    │
    ▼
Scoring Engine    →  Weight remaining tools by user preferences
    │
    ▼
Ranking           →  Sort by score descending
    │
    ▼
Reasoning Engine  →  Build plain-English explanation from actual answers
    │
    ▼
Result            →  Best fit + Alternative + Eliminated summary + Debug trace
```

---

## Key Design Decisions

**Hard constraints are binary eliminators, not penalties.**
If a user says "strict no bots" and a tool requires a bot, that tool is *removed* — not penalized -3 points. A tool with -3 can still win. An eliminated tool cannot. This is the right boundary.

**All numbers live in `rules.js`. Zero hardcoded in logic files.**
Every weight is named and documented in one place. Changing system behavior means changing one number, not hunting through functions.

**LLMs generate data, never decisions.**
For dynamic categories the system doesn't know about, Claude is called to research tools and generate structured JSON. But the *scoring*, *ranking*, and *reasoning* remain 100% deterministic. Claude fills in the data model; the engine does the thinking.

**The debug panel is a first-class feature.**
Every score point is logged with a reason string. Users can toggle Debug mode to see: raw input variables, which tools were eliminated and why, numeric scores for every tool, and every scoring event in order. Explainability is not an afterthought.

**Adaptive question count.**
Each category defines `minQuestions` and `earlyExitGap`. After each answer, the engine checks whether the score gap between the top two tools already exceeds the threshold. If yes, remaining questions are skipped — the answer is already confident enough. More complex categories (budgeting, where 6 tools overlap heavily) require higher gaps before early exit.

---

## Categories

| Category | Tools | Key differentiators |
|----------|-------|---------------------|
| 📝 AI Meeting Note-Takers | 10 | Platform, bot preference, transcript vs. summary |
| 💪 Fitness & Habit Trackers | 7 | Gym vs. habits, iOS vs. Android, analytics depth |
| ✅ Productivity & Task Managers | 5 | Apple-only constraint, solo vs. team, automation |
| 💰 Budgeting & Finance Apps | 6 | Zero-based vs. passive, bank sync, household sharing |
| 🤖 AI Assistants | 5 | Use case, accuracy vs. speed, integrations |
| 🔍 **Any category** | researched live | Claude generates tools + questions on the fly |

---

## Running Locally

```bash
# 1. Clone and install
git clone https://github.com/your-username/tool-finder.git
cd tool-finder
npm install

# 2. Add your Anthropic API key (only needed for dynamic categories)
cp .env.example .env
# Edit .env → add ANTHROPIC_API_KEY=sk-ant-...

# 3. Start both React (port 3000) and Express server (port 3001)
npm run dev

# Or: start React only (static categories work without the server)
npm start
```

The 5 static categories work with zero API calls. Dynamic category research requires the Express server and an Anthropic API key.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React (CRA), Inter font |
| Backend | Node.js + Express (dev) / Vercel Serverless (production) |
| AI layer | Anthropic Claude API (data generation only) |
| Styling | Plain CSS with design tokens, mobile responsive |
| Data | Structured JSON configs — no database |

---

## Project Structure

```
src/
├── data/
│   ├── categories/          ← one folder per niche
│   │   ├── ai_meeting_tools/
│   │   ├── fitness_apps/
│   │   ├── productivity_tools/
│   │   ├── budgeting_apps/
│   │   └── ai_tools/
│   ├── categoryDetector.js  ← keyword → category ID
│   ├── categoryRegistry.js  ← static imports + metadata
│   └── dynamicCategoryBuilder.js ← LLM JSON → config
├── logic/
│   ├── decisionEngine.js    ← pipeline + early-exit logic
│   ├── scoringEngine.js     ← weighted scoring + extraRules
│   └── reasoningEngine.js   ← deterministic text generation
└── components/
    ├── ChatUI.jsx / .css
    ├── ResultCard.jsx / .css
    ├── DebugPanel.jsx / .css
    └── WelcomeBanner.jsx / .css
server/
├── index.js                 ← Express server (local dev)
└── categoryResearcher.js    ← Claude prompt + JSON parsing
api/
└── research-category.js     ← Vercel serverless function
```

---

## Extending to a New Niche

To add a new static category:

1. Create `src/data/categories/my_niche/tools.js|questions.js|rules.js`
2. Add keywords to `src/data/categoryDetector.js`
3. Import and register in `src/data/categoryRegistry.js`
4. Nothing in the decision engine, scoring engine, or UI changes

The system is intentionally designed so new niches are a data problem, not a code problem.

---

*Built as a portfolio project to demonstrate systems thinking, product reasoning, and agentic AI system design.*
