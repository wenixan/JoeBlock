const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const SEARXNG_URL = (process.env.SEARXNG_URL || "https://search.sapti.me").replace(/\/$/, "");

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/search", async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.json({ results: [] });
  try {
    const endpoint = `${SEARXNG_URL}/search?q=${encodeURIComponent(q)}&format=json`;
    const response = await fetch(endpoint, { headers: { "User-Agent": "JoeBlock/1.0" } });
    if (!response.ok) throw new Error(`Search provider returned ${response.status}`);
    const data = await response.json();
    res.json({ results: (data.results || []).slice(0, 15).map(item => ({
      title: item.title || "",
      url: item.url || "",
      content: item.content || ""
    })) });
  } catch (error) {
    res.status(502).json({ error: "Search provider unavailable", details: error.message });
  }
});

app.listen(PORT, "0.0.0.0", () => console.log(`JoeBlock running on port ${PORT}`));
