const http = require("http");
const fs = require("fs");
const path = require("path");
const { Firestore, FieldValue } = require("@google-cloud/firestore");

const PORT = Number(process.env.PORT || 8080);
const HOST = "0.0.0.0";
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_DIR = path.join(__dirname, "data");
const INQUIRY_FILE = path.join(DATA_DIR, "inquiries.jsonl");
const FIRESTORE_DATABASE_ID = process.env.FIRESTORE_DATABASE_ID || "savorkj-db";
const FIRESTORE_COLLECTION = process.env.FIRESTORE_COLLECTION || "inquiries";

const firestore = new Firestore({
  databaseId: FIRESTORE_DATABASE_ID,
  ...(process.env.GOOGLE_CLOUD_PROJECT ? { projectId: process.env.GOOGLE_CLOUD_PROJECT } : {}),
});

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
  ".txt": "text/plain; charset=utf-8",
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

function cleanText(value, maxLen) {
  return String(value || "").trim().slice(0, maxLen);
}

const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || "wangwentao99lu7@gmail.com";

async function sendNotification(record) {
  const summaryLines = [
    `Ref: ${record.id}`,
    `Name: ${record.name}`,
    `Phone / WhatsApp / WeChat: ${record.phone}`,
    `Email: ${record.email}`,
    `Company: ${record.company || "-"}`,
    `Country / Market: ${record.country || "-"}`,
    `Partnership Type: ${record.type}`,
    `Interested Product: ${record.product}`,
    `Message: ${record.message || "-"}`,
    `Time: ${record.ts}`,
  ];

  if (process.env.RESEND_API_KEY) {
    try {
      const resp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "SAVOR KJ Inquiries <onboarding@resend.dev>",
          to: [NOTIFY_EMAIL],
          reply_to: record.email,
          subject: `[SAVOR KJ Inquiry] ${record.name} - ${record.product}`,
          text: summaryLines.join("\n"),
        }),
      });
      if (!resp.ok) {
        console.error("[INQUIRY_EMAIL_ERROR]", resp.status, await resp.text());
      }
    } catch (err) {
      console.error("[INQUIRY_EMAIL_ERROR]", err && err.message ? err.message : err);
    }
  }

  if (process.env.NOTIFY_WEBHOOK_URL) {
    try {
      await fetch(process.env.NOTIFY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          msg_type: "text",
          content: { text: `[SAVOR KJ 新留言]\n${summaryLines.join("\n")}` },
        }),
      });
    } catch (err) {
      console.error("[INQUIRY_WEBHOOK_ERROR]", err && err.message ? err.message : err);
    }
  }
}

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/api/health") {
    return sendJson(res, 200, {
      ok: true,
      service: "savorkj-official-site",
      database: FIRESTORE_DATABASE_ID,
      ts: new Date().toISOString(),
    });
  }

  if (req.method === "POST" && req.url === "/api/inquiries") {
    let raw = "";
    let tooLarge = false;
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) {
        tooLarge = true;
        req.destroy();
      }
    });
    req.on("end", async () => {
      if (tooLarge) return;
      let body;
      try {
        body = JSON.parse(raw || "{}");
      } catch (_) {
        return sendJson(res, 400, { ok: false, error: "Invalid JSON payload." });
      }

      const name = cleanText(body.name, 200);
      const phone = cleanText(body.phone, 80);
      const email = cleanText(body.email, 320);
      const company = cleanText(body.company, 200);
      const country = cleanText(body.country, 100);
      const type = cleanText(body.type || "Wholesale / Distributor", 100);
      const product = cleanText(body.product || "All Products", 200);
      const message = cleanText(body.message, 5000);

      if (!name || !email || !phone) {
        return sendJson(res, 400, { ok: false, error: "Name, email, and phone/WhatsApp/WeChat are required." });
      }

      const record = {
        id: "INQ-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase(),
        ts: new Date().toISOString(),
        name,
        phone,
        email,
        company,
        country,
        type,
        product,
        message,
      };

      try {
        await firestore.collection(FIRESTORE_COLLECTION).doc(record.id).set({
          ...record,
          createdAt: FieldValue.serverTimestamp(),
        });
        sendNotification(record).catch(() => {});
        return sendJson(res, 200, { ok: true, id: record.id });
      } catch (err) {
        console.error("[INQUIRY_FIRESTORE_ERROR]", err && err.message ? err.message : err);
        if (process.env.K_SERVICE || process.env.FIRESTORE_REQUIRED === "true") {
          return sendJson(res, 500, { ok: false, error: "Could not save inquiry right now. Please try again." });
        }
        try {
          fs.mkdirSync(DATA_DIR, { recursive: true });
          fs.appendFileSync(INQUIRY_FILE, JSON.stringify(record) + "\n", "utf-8");
        } catch (_) {
          console.log("[INQUIRY]", JSON.stringify(record));
        }
        return sendJson(res, 200, { ok: true, id: record.id });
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
  console.log(`SAVOR KJ Official Site running on http://${HOST}:${PORT} (Firestore DB: ${FIRESTORE_DATABASE_ID})`);
});
