export default function handler(_req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.status(200).json({
    ok: true,
    runtime: "vercel-serverless",
    engines: ["Fetch Multi-Portails", "Apify v2", "Gemini 2.5 Flash"],
    timestamp: new Date().toISOString()
  });
}
