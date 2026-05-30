// ─── VERCEL SERVERLESS FUNCTION ───────────────────────────────────────────────
//
// Replaces server/index.js for Vercel deployments.
// Vercel auto-routes POST /api/research-category to this file.
// Set ANTHROPIC_API_KEY in your Vercel project environment variables.
// Set RESEARCH_ENABLED=false to disable dynamic research on the hosted demo.

const { researchCategory } = require("../server/categoryResearcher");

module.exports = async (req, res) => {
  // CORS headers for browser requests
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  // Allow disabling dynamic research on the hosted demo
  if (process.env.RESEARCH_ENABLED === "false") {
    return res.status(403).json({
      success: false,
      error:
        "Dynamic category research is disabled on this demo. Run the project locally with your own ANTHROPIC_API_KEY to use this feature.",
    });
  }

  const { query } = req.body || {};

  if (!query || typeof query !== "string" || !query.trim()) {
    return res.status(400).json({ success: false, error: "query is required" });
  }

  if (query.trim().length > 200) {
    return res.status(400).json({ success: false, error: "query is too long (max 200 chars)" });
  }

  try {
    const category = await researchCategory(query.trim());
    res.status(200).json({ success: true, category });
  } catch (err) {
    console.error("[api/research-category]", err.message);
    const isKeyMissing = err.message?.includes("ANTHROPIC_API_KEY");
    res.status(500).json({
      success: false,
      error: isKeyMissing
        ? "API key not configured on this server."
        : "Could not research that category. Please try again.",
    });
  }
};
