import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import scrapeHandler from "./api/scrape.js";
import healthHandler from "./api/health.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3002);

function wrapRes(res) {
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (obj) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(obj));
  };
  return res;
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

http
  .createServer(async (req, res) => {
    wrapRes(res);
    const urlPath = (req.url || "/").split("?")[0];

    if (urlPath === "/api/health") return healthHandler(req, res);
    if (urlPath === "/api/scrape") {
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", async () => {
        try {
          req.body = body ? JSON.parse(body) : {};
        } catch {
          req.body = {};
        }
        await scrapeHandler(req, res);
      });
      return;
    }

    const rel = urlPath === "/" ? "/index.html" : urlPath;
    const filePath = path.join(__dirname, "public", rel);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath);
      res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
      fs.createReadStream(filePath).pipe(res);
    } else {
      res.status(404).end("Not Found");
    }
  })
  .listen(PORT, "0.0.0.0", () => {
    console.log(`JOB DIGEST VERCEL (local) sur http://localhost:${PORT}`);
  });
