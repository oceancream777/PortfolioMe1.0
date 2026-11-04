import http from "node:http";
import { handleDiaryEmail } from "./diary-email.mjs";
import { handleQuestion } from "./questions.mjs";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
const root = path.resolve("dist");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".json": "application/json",
  ".txt": "text/plain",
};
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const pathname = decodeURIComponent(url.pathname);
    if (pathname === "/api/diary-email") return handleDiaryEmail(req, res);
    if (pathname === "/api/questions") return handleQuestion(req, res);
    const full = path.resolve(
      root,
      "." + pathname + (pathname.endsWith("/") ? "index.html" : ""),
    );
    if (!full.startsWith(root + path.sep)) {
      res.writeHead(403);
      return res.end("Forbidden");
    }
    const s = await stat(full);
    if (!s.isFile()) throw Error("not file");
    res.setHeader(
      "Content-Type",
      types[path.extname(full)] || "application/octet-stream",
    );
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader(
      "Permissions-Policy",
      "camera=(), geolocation=(), payment=()",
    );
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self' blob:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:",
    );
    res.setHeader(
      "Cache-Control",
      /\/assets\/.*-[\w-]{8,}\./.test(full)
        ? "public, max-age=31536000, immutable"
        : "public, max-age=300",
    );
    res.writeHead(200);
    if (req.method === "HEAD") res.end();
    else res.end(await readFile(full));
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Page not found. Visit / or /work.html.");
  }
});
server.listen(Number(process.env.PORT) || 3000, "0.0.0.0", () =>
  console.log(`D’aM City at http://localhost:${process.env.PORT || 3000}`),
);
