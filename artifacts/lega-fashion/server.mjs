import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const publicRoot = path.resolve(here, "dist/public");
const port = Number(process.env.PORT || 3000);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

async function resolveFile(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }

  const safePath = path.resolve(publicRoot, `.${decoded}`);
  if (safePath !== publicRoot && !safePath.startsWith(publicRoot + path.sep)) {
    return null;
  }

  try {
    const details = await stat(safePath);
    if (details.isFile()) return safePath;
    if (details.isDirectory()) {
      const indexPath = path.join(safePath, "index.html");
      const indexDetails = await stat(indexPath);
      if (indexDetails.isFile()) return indexPath;
    }
  } catch {
    // Missing assets and client-side routes fall through to index.html.
  }

  return path.join(publicRoot, "index.html");
}

const server = createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end("Method Not Allowed");
    return;
  }

  const requestUrl = new URL(req.url || "/", "http://localhost");
  const filePath = await resolveFile(requestUrl.pathname);
  if (!filePath) {
    res.writeHead(400);
    res.end("Bad Request");
    return;
  }

  try {
    const body = await readFile(filePath);
    const extension = path.extname(filePath).toLowerCase();
    const isEntry = path.basename(filePath) === "index.html";

    res.writeHead(200, {
      "Content-Type": contentTypes[extension] || "application/octet-stream",
      "Content-Length": body.length,
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Cache-Control": isEntry ? "no-cache" : "public, max-age=31536000, immutable",
    });
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    res.writeHead(503, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("LEGA storefront build is not available yet. Complete the production build first.");
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`LEGA storefront listening on port ${port}`);
});
