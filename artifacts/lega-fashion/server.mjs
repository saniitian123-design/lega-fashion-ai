import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const publicRoot = path.resolve(here, "dist/public");
const port = Number(process.env.PORT || 3000);

// Keep WooCommerce server-to-server. The browser calls this same-origin proxy,
// so the storefront does not depend on WordPress cross-origin CORS headers.
const storeApiOrigin = "https://shop.legafashion.com/wp-json/wc/store/v1";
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

async function proxyStoreApi(req, res, requestUrl) {
  // This proxy is intentionally read-only. Product listing is public and
  // does not require WooCommerce REST API keys. Cart/checkout remain on shop.
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end(JSON.stringify({ message: "Method Not Allowed" }));
    return;
  }

  const apiPath = requestUrl.pathname.slice("/api/store".length) || "/";
  if (!apiPath.startsWith("/products") || apiPath.includes("..")) {
    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ message: "Store API route not found" }));
    return;
  }

  const target = new URL(storeApiOrigin + apiPath);
  target.search = requestUrl.search;

  try {
    const upstream = await fetch(target, {
      method: req.method,
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(15000),
    });

    const body = req.method === "HEAD" ? null : Buffer.from(await upstream.arrayBuffer());
    const headers = {
      "Content-Type": upstream.headers.get("content-type") || "application/json; charset=utf-8",
      "X-LEGA-Node-Server": "active",
      "X-LEGA-Store-Proxy": "active",
      "Cache-Control": "public, max-age=30, stale-while-revalidate=60",
      "X-Content-Type-Options": "nosniff",
    };
    for (const name of ["link", "x-wp-total", "x-wp-totalpages"]) {
      const value = upstream.headers.get(name);
      if (value) headers[name] = value;
    }

    res.writeHead(upstream.status, headers);
    res.end(body);
  } catch (error) {
    console.error("WooCommerce Store API proxy failed:", error);
    res.writeHead(502, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify({
      message: "The LEGA store could not be reached. Please try again shortly.",
    }));
  }
}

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
  const requestUrl = new URL(req.url || "/", "http://localhost");

  // A tiny diagnostic route distinguishes the live Node.js process from a
  // static SPA fallback. It intentionally returns no secrets or account data.
  if (requestUrl.pathname === "/health") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-LEGA-Node-Server": "active",
    });
    res.end(JSON.stringify({
      status: "ok",
      app: "lega-fashion",
      storeProxy: "same-origin",
    }));
    return;
  }

  if (requestUrl.pathname === "/api/store" || requestUrl.pathname.startsWith("/api/store/")) {
    await proxyStoreApi(req, res, requestUrl);
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end("Method Not Allowed");
    return;
  }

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
