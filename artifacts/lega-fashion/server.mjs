import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { timingSafeEqual } from "node:crypto";

const here = path.dirname(fileURLToPath(import.meta.url));
const publicRoot = path.resolve(here, "dist/public");
const port = Number(process.env.PORT || 3000);
const storeApiOrigin = "https://shop.legafashion.com/wp-json/wc/store/v1";
const wcRestOrigin = (process.env.WC_REST_API_BASE_URL || "https://shop.legafashion.com/wp-json/wc/v3").replace(/\/$/, "");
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

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...extraHeaders,
  });
  res.end(JSON.stringify(data));
}

async function readJsonBody(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk.toString();
    if (raw.length > 1024 * 1024) throw new Error("Request body is too large.");
  }
  if (!raw.trim()) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("Request body must be valid JSON.");
  }
}

function adminIsAuthorized(req) {
  const expected = process.env.LEGA_ADMIN_TOKEN || "";
  const authHeader = req.headers.authorization || "";\n  const bearer = typeof authHeader === "string" && authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";\n  const supplied = req.headers["x-lega-admin-token"] || bearer;
  if (!expected || typeof supplied !== "string") return false;
  const expectedBytes = Buffer.from(expected);
  const suppliedBytes = Buffer.from(supplied);
  return expectedBytes.length === suppliedBytes.length && timingSafeEqual(expectedBytes, suppliedBytes);
}

function wooAdminHeaders() {
  const key = process.env.WC_CONSUMER_KEY || "";
  const secret = process.env.WC_CONSUMER_SECRET || "";
  if (!key || !secret) return null;
  return {
    Accept: "application/json",
    "Content-Type": "application/json",
    Authorization: "Basic " + Buffer.from(key + ":" + secret).toString("base64"),
  };
}

async function proxyStoreApi(req, res, requestUrl) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    sendJson(res, 405, { message: "Method Not Allowed" }, { Allow: "GET, HEAD" });
    return;
  }

  const apiPath = requestUrl.pathname.slice("/api/store".length) || "/";
  if (!apiPath.startsWith("/products") || apiPath.includes("..")) {
    sendJson(res, 404, { message: "Store API route not found" });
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
    sendJson(res, 502, { message: "The LEGA store could not be reached. Please try again shortly." });
  }
}

async function proxyWooAdmin(req, res, requestUrl) {
  if (!process.env.LEGA_ADMIN_TOKEN) {
    sendJson(res, 503, { message: "Admin access is not configured yet. Add LEGA_ADMIN_TOKEN in Hostinger runtime environment variables." });
    return;
  }
  if (!adminIsAuthorized(req)) {
    sendJson(res, 401, { message: "The LEGA admin token is incorrect." });
    return;
  }

  const authHeaders = wooAdminHeaders();
  if (!authHeaders) {
    sendJson(res, 503, { message: "WooCommerce write access is not configured. Add WC_CONSUMER_KEY and WC_CONSUMER_SECRET in Hostinger runtime environment variables." });
    return;
  }

  const chatgptMode = requestUrl.pathname === "/api/chatgpt" || requestUrl.pathname.startsWith("/api/chatgpt/");\n  const route = requestUrl.pathname.slice(chatgptMode ? "/api/chatgpt".length : "/api/admin".length);
  let upstreamPath = "";
  let method = req.method;
  let body;

  if (route === "/categories" && method === "GET") {
    upstreamPath = "/products/categories";
  } else if (route === "/products" && method === "GET") {
    upstreamPath = "/products";
  } else if (route === "/products" && method === "POST") {
    upstreamPath = "/products";
    body = await readJsonBody(req);
  } else {
    const productMatch = route.match(/^\/products\/([0-9]+)$/);
    if (!productMatch) {
      sendJson(res, 404, { message: "Admin catalogue route not found." });
      return;
    }
    if (method === "PUT") {
      upstreamPath = "/products/" + productMatch[1];
      body = await readJsonBody(req);
    } else if (method === "DELETE") {
      upstreamPath = "/products/" + productMatch[1];
    } else {
      sendJson(res, 405, { message: "Method Not Allowed" }, { Allow: "GET, PUT, DELETE" });
      return;
    }
  }

  if (body) {
    if (typeof body.name === "string" && body.name.length > 180) {
      sendJson(res, 400, { message: "Product name is too long." });
      return;
    }
    if (body.regular_price !== undefined) {
      const price = Number(body.regular_price);
      if (!Number.isFinite(price) || price <= 0) {
        sendJson(res, 400, { message: "Enter a valid positive product price." });
        return;
      }
    }
    if (body.images && (!Array.isArray(body.images) || body.images.some((image) => !image || typeof image.src !== "string" || !/^https:\/\//i.test(image.src)))) {
      sendJson(res, 400, { message: "Product images must use valid HTTPS URLs." });
      return;
    }
    if (body.status && !["draft", "publish", "private"].includes(body.status)) {
      sendJson(res, 400, { message: "Product status must be draft or publish." });
      return;
    }
  }

  const target = new URL(wcRestOrigin + upstreamPath);
  if (route === "/products" && method === "GET") {
    const perPage = Math.min(100, Math.max(1, Number(requestUrl.searchParams.get("per_page") || 100)));
    target.searchParams.set("per_page", String(perPage));
    target.searchParams.set("status", "any");
    const search = requestUrl.searchParams.get("search");
    if (search) target.searchParams.set("search", search.slice(0, 100));
  }
  if (route === "/categories") {
    target.searchParams.set("per_page", "100");
    target.searchParams.set("hide_empty", "false");
  }
  if (method === "DELETE" && !chatgptMode) target.searchParams.set("force", "false");

  try {
    const upstream = await fetch(target, {
      method,
      headers: authHeaders,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(20000),
    });
    const raw = await upstream.text();
    let result;
    try { result = raw ? JSON.parse(raw) : {}; }
    catch { result = { message: "WooCommerce returned an unreadable response." }; }
    sendJson(res, upstream.status, result, {
      "X-LEGA-Admin-Proxy": "active",
    });
  } catch (error) {
    console.error("LEGA WooCommerce admin proxy failed:", error);
    sendJson(res, 502, { message: "The WooCommerce admin service could not be reached. Check the shop domain and Hostinger runtime settings." });
  }
}

async function resolveFile(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }

  const safePath = path.resolve(publicRoot, "." + decoded);
  if (safePath !== publicRoot && !safePath.startsWith(publicRoot + path.sep)) return null;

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
  try {
    if (requestUrl.pathname === "/health" && (req.method === "GET" || req.method === "HEAD")) {
      sendJson(res, 200, { status: "ok", app: "lega-fashion", storeProxy: "same-origin", adminProxy: "available" });
      return;
    }

    if (requestUrl.pathname === "/api/payment-config" && req.method === "GET") {
      sendJson(res, 200, { upiConfigured: Boolean(process.env.LEGA_UPI_PAYMENT_URL) });
      return;
    }

    if (requestUrl.pathname === "/api/admin" || requestUrl.pathname.startsWith("/api/admin/") || requestUrl.pathname === "/api/chatgpt" || requestUrl.pathname.startsWith("/api/chatgpt/")) {
      await proxyWooAdmin(req, res, requestUrl);
      return;
    }

    if (requestUrl.pathname === "/api/store" || requestUrl.pathname.startsWith("/api/store/")) {
      await proxyStoreApi(req, res, requestUrl);
      return;
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
      sendJson(res, 405, { message: "Method Not Allowed" }, { Allow: "GET, HEAD" });
      return;
    }

    const filePath = await resolveFile(requestUrl.pathname);
    if (!filePath) {
      res.writeHead(400);
      res.end("Bad Request");
      return;
    }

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
  } catch (error) {
    const status = error instanceof Error && error.message === "Request body is too large." ? 413 : 400;
    sendJson(res, status, { message: error instanceof Error ? error.message : "Request failed." });
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log("LEGA storefront listening on port " + port);
});
