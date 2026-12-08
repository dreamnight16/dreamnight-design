#!/usr/bin/env node
/**
 * DNDL 3.0 static server. No dependencies.
 * Usage: node tools/serve.mjs [port]
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.argv[2] || 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".md": "text/markdown; charset=utf-8",
  ".ico": "image/x-icon"
};

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname); }
  catch { res.writeHead(400).end("Bad request"); return; }
  if (urlPath.endsWith("/")) urlPath += "index.html";
  const file = path.resolve(root, "." + urlPath);
  if (!file.startsWith(root + path.sep) && file !== root) {
    res.writeHead(403).end("Forbidden"); return;
  }
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("Not found: " + urlPath); return; }
    res.writeHead(200, {
      "content-type": types[path.extname(file).toLowerCase()] || "application/octet-stream",
      "cache-control": "no-store",
      "content-length": stat.size
    });
    fs.createReadStream(file).pipe(res);
  });
}).listen(port, "127.0.0.1", () => {
  console.log("DNDL 3.0 -> http://127.0.0.1:" + port + "/index.html");
});
