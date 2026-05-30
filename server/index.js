// ─── EXPRESS SERVER ───────────────────────────────────────────────────────────
//
// Lightweight proxy server that sits between the React frontend and the
// Anthropic API. Keeps the API key server-side.
//
// Port: 3001 (React dev server on 3000 proxies /api/* calls here)
// Start: node server/index.js   (or via npm run dev which starts both)

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { researchCategory } = require("./categoryResearcher");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// ─── HEALTH CHECK ─────────────────────────────────────────────────────────────

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    hasApiKey: !!process.env.ANTHROPIC_API_KEY,
  });
});

// ─── CATEGORY RESEARCH ────────────────────────────────────────────────────────
//
// POST /api/research-category
// Body: { query: "password managers" }
// Response: { success: true, category: { ...raw LLM data... } }

app.post("/api/research-category", async (req, res) => {
  const { query } = req.body;

  if (!query || typeof query !== "string" || query.trim().length === 0) {
    return res.status(400).json({ success: false, error: "query is required" });
  }

  if (query.trim().length > 200) {
    return res.status(400).json({ success: false, error: "query is too long (max 200 chars)" });
  }

  try {
    const category = await researchCategory(query.trim());
    res.json({ success: true, category });
  } catch (err) {
    console.error("[server] Research failed:", err.message);

    // Give the frontend a clear, user-friendly error signal
    const isKeyMissing = err.message.includes("ANTHROPIC_API_KEY");
    res.status(500).json({
      success: false,
      error: isKeyMissing
        ? "API key not configured. Add ANTHROPIC_API_KEY to your .env file and restart the server."
        : "Could not research that category. Please try again or choose from the list.",
      detail: err.message,
    });
  }
});

// ─── START ────────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`\n🚀 Tool Finder server running on http://localhost:${PORT}`);
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn(
      "⚠️  ANTHROPIC_API_KEY is not set — dynamic category research will fail.\n" +
      "   Copy .env.example to .env and add your key.\n"
    );
  } else {
    console.log("✓  ANTHROPIC_API_KEY loaded");
  }
});
