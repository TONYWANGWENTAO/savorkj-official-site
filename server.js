const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT || 8080);
const HOST = "0.0.0.0";
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_DIR = path.join(__dirname, "data");
const INQUIRY_FILE = path.join(DATA_DIR, "inquiries.jsonl");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function serveStatic(reqPath, res) {
  const cleanPath = reqPath.split("?")[0];
  let filePath = path.join(PUBLIC_DIR, cleanPath === "/" ? "index.html" : cleanPath);
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.stat(resolved, (err, stat) => {
    if (err || !stat.isFile()) {
      const fallback = path.join(PUBLIC_DIR, "index.html");
      fs.readFile(fallback, (fbErr, content) => {
        if (fbErr) {
          res.writeHead(404);
          res.end("Not Found");
          return;
        }
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(content);
      });
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    const cacheHeader = ext === ".html" ? "public, max-age=300" : "public, max-age=86400";
    res.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": stat.size,
      "Cache-Control": cacheHeader,
    });
    fs.createReadStream(resolved).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/api/health") {
    return sendJson(res, 200, { ok: true, service: "savorkj-official-site", ts: new Date().toISOString() });
  }

  if (req.method === "POST" && req.url === "/api/inquiries") {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) req.destroy();
    });
    req.on("end", () => {
      try {
        const body = JSON.parse(raw || "{}");
        const name = String(body.name || "").trim();
        const email = String(body.email || "").trim();
        const type = String(body.type || "Wholesale / Distributor").trim();
        const product = String(body.product || "All Products").trim();
        const message = String(body.message || "").trim();
        if (!name || !email) {
          return sendJson(res, 400, { ok: false, error: "Name and email are required." });
        }
        const record = {
          id: "INQ-" + Date.now(),
          ts: new Date().toISOString(),
          name,
          email,
          company: String(body.company || "").trim(),
          country: String(body.country || "").trim(),
          type,
          product,
          message,
        };
        try {
          fs.mkdirSync(DATA_DIR, { recursive: true });
          fs.appendFileSync(INQUIRY_FILE, JSON.stringify(record) + "\n", "utf-8");
        } catch (_) {
          // Read-only filesystem fallback: still log structured record to stdout for Cloud Run logs
          console.log("[INQUIRY]", JSON.stringify(record));
        }
        return sendJson(res, 200, { ok: true, id: record.id });
      } catch (e) {
        return sendJson(res, 400, { ok: false, error: "Invalid JSON payload." });
      }
    });
    return;
  }

  if (req.method === "GET" || req.method === "HEAD") {
    return serveStatic(req.url || "/", res);
  }

  res.writeHead(405);
  res.end("Method Not Allowed");
});

server.listen(PORT, HOST, () => {
  console.log(`SAVOR KJ Official Site running on http://${HOST}:${PORT}`);
});
