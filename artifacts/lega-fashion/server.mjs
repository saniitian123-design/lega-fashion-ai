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
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".ico": "image/x-icon", ".woff": "font/woff",
  ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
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
  try { return JSON.parse(raw); }
  catch { throw new Error("Request body must be valid JSON."); }
}

function secureEquals(expected, supplied) {
  if (!expected || typeof supplied !== "string") return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(supplied);
  return a.length === b.length && timingSafeEqual(a, b);
}

function isChatGptAuthorized(req) {
  const header = req.headers.authorization || "";
  const token = typeof header === "string" && header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  return secureEquals(process.env.LEGA_CHATGPT_ACTION_TOKEN || "", token);
}

function isBrowserAdminAuthorized(req) {
  return secureEquals(process.env.LEGA_ADMIN_TOKEN || "", req.headers["x-lega-admin-token"] || "");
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

async function wooRequest(apiPath, method = "GET", body) {
  const headers = wooAdminHeaders();
  if (!headers) throw new Error("WooCommerce write access is not configured. Add WC_CONSUMER_KEY and WC_CONSUMER_SECRET in Hostinger runtime environment variables.");
  const url = new URL(wcRestOrigin + apiPath);
  const response = await fetch(url, {
    method, headers, body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  const raw = await response.text();
  let data;
  try { data = raw ? JSON.parse(raw) : {}; }
  catch { data = { message: "WooCommerce returned an unreadable response." }; }
  return { response, data };
}


async function getApprovedProductTagId() {
  const lookup = await wooRequest("/products/tags?search=LEGA%20Approved&per_page=100");
  if (!lookup.response.ok || !Array.isArray(lookup.data)) {
    throw new Error("Could not verify the LEGA Approved catalogue tag.");
  }
  const existing = lookup.data.find((tag) => tag.slug === "lega-approved");
  if (existing) return Number(existing.id);

  const created = await wooRequest("/products/tags", "POST", {
    name: "LEGA Approved",
    slug: "lega-approved",
  });
  if (!created.response.ok || !created.data?.id) {
    throw new Error("Could not create the LEGA Approved catalogue tag.");
  }
  return Number(created.data.id);
}

async function setApprovalTagForStatus(body, status, existingTags = []) {
  const tagId = await getApprovedProductTagId();
  const ids = existingTags.map((tag) => Number(tag.id)).filter(Number.isInteger);
  const supplied = Array.isArray(body.tags) ? body.tags.map((tag) => Number(tag.id)).filter(Number.isInteger) : ids;
  const withoutApproval = supplied.filter((id) => id !== tagId);
  body.tags = status === "publish"
    ? [...withoutApproval, tagId].map((id) => ({ id }))
    : withoutApproval.map((id) => ({ id }));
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
      method: req.method, headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(15000),
    });
    const body = req.method === "HEAD" ? null : Buffer.from(await upstream.arrayBuffer());
    const headers = {
      "Content-Type": upstream.headers.get("content-type") || "application/json; charset=utf-8",
      "X-LEGA-Node-Server": "active", "X-LEGA-Store-Proxy": "active",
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

function isLegaSku(product) {
  return typeof product?.sku === "string" && product.sku.trim().toUpperCase().startsWith("LEGA-");
}

function validateProductBody(body, chatgptMode, creating) {
  if (typeof body.name === "string" && body.name.length > 180) return "Product name is too long.";
  if (body.regular_price !== undefined) {
    const price = Number(body.regular_price);
    if (!Number.isFinite(price) || price <= 0) return "Enter a valid positive product price.";
  }
  if (body.images && (!Array.isArray(body.images) || body.images.some((image) => !image || typeof image.src !== "string" || !/^https:\/\//i.test(image.src)))) {
    return "Product images must use valid HTTPS URLs.";
  }
  if (body.status && !["draft", "publish", "private"].includes(body.status)) return "Product status must be draft, publish or private.";
  if (body.stock_quantity !== undefined && (!Number.isInteger(Number(body.stock_quantity)) || Number(body.stock_quantity) < 0)) {
    return "Stock quantity must be a whole number of zero or more.";
  }
  if (chatgptMode && (creating || body.sku !== undefined) && !isLegaSku({ sku: body.sku })) {
    return "Every LEGA product SKU must begin with LEGA-.";
  }
  return null;
}

async function proxyWooAdmin(req, res, requestUrl, chatgptMode) {
  if (chatgptMode ? !isChatGptAuthorized(req) : !isBrowserAdminAuthorized(req)) {
    sendJson(res, 401, { message: "The LEGA product manager access token is missing or incorrect." });
    return;
  }

  const headers = wooAdminHeaders();
  if (!headers) {
    sendJson(res, 503, { message: "WooCommerce API access is not configured. Add WC_CONSUMER_KEY and WC_CONSUMER_SECRET in Hostinger runtime environment variables." });
    return;
  }

  const route = requestUrl.pathname.slice(chatgptMode ? "/api/chatgpt".length : "/api/admin".length);
  const method = req.method;
  const productMatch = route.match(/^\/products\/([0-9]+)$/);

  try {
    if (route === "/categories" && method === "GET") {
      const { response, data } = await wooRequest("/products/categories?per_page=100&hide_empty=false");
      sendJson(res, response.status, data);
      return;
    }

    if (route === "/products" && method === "GET") {
      const perPage = Math.min(100, Math.max(1, Number(requestUrl.searchParams.get("per_page") || 100)));
      const query = new URLSearchParams({ per_page: String(perPage), status: "any" });
      const search = requestUrl.searchParams.get("search");
      if (search) query.set("search", search.slice(0, 100));
      const { response, data } = await wooRequest("/products?" + query.toString());
      const result = chatgptMode && response.ok && Array.isArray(data) ? data.filter(isLegaSku) : data;
      sendJson(res, response.status, result);
      return;
    }

    if (route === "/products" && method === "POST") {
      const body = await readJsonBody(req);
      if (chatgptMode) {
        const validation = validateProductBody(body, true, true);
        if (validation) { sendJson(res, 400, { message: validation }); return; }
        if (!body.name || !body.regular_price || !body.category_id) {
          sendJson(res, 400, { message: "Product name, price and category_id are required. Call GET /categories to choose a category." });
          return;
        }
        const categoryId = Number(body.category_id);
        if (!Number.isInteger(categoryId) || categoryId < 1) {
          sendJson(res, 400, { message: "Choose a valid category_id from GET /categories." });
          return;
        }
        body.categories = [{ id: categoryId }];
        delete body.category_id;
        if (body.status === undefined) body.status = "draft";
        if (body.stock_quantity !== undefined) {
          body.manage_stock = true;
          body.stock_status = Number(body.stock_quantity) > 0 ? "instock" : "outofstock";
        } else if (body.stock_status === undefined) {
          body.stock_status = "outofstock";
        }
      }
      const validation = validateProductBody(body, chatgptMode, false);
      if (validation) { sendJson(res, 400, { message: validation }); return; }
      if (body.status) await setApprovalTagForStatus(body, body.status);
      const { response, data } = await wooRequest("/products", "POST", body);
      sendJson(res, response.status, data);
      return;
    }

    if (productMatch && chatgptMode && method === "GET") {
      const { response, data } = await wooRequest("/products/" + productMatch[1]);
      if (!response.ok || !isLegaSku(data)) {
        sendJson(res, 404, { message: "That product is not an approved LEGA SKU, or it could not be found." });
        return;
      }
      sendJson(res, response.status, data);
      return;
    }

    if (productMatch && (method === "PUT" || (chatgptMode && method === "PATCH"))) {
      const body = await readJsonBody(req);
      if (chatgptMode) {
        const existing = await wooRequest("/products/" + productMatch[1]);
        if (!existing.response.ok || !isLegaSku(existing.data)) {
          sendJson(res, 404, { message: "That product is not an approved LEGA SKU, or it could not be found." });
          return;
        }
        const validation = validateProductBody(body, true, false);
        if (validation) { sendJson(res, 400, { message: validation }); return; }
        if (body.stock_quantity !== undefined) {
          body.manage_stock = true;
          body.stock_status = Number(body.stock_quantity) > 0 ? "instock" : "outofstock";
        }
      }
      const validation = validateProductBody(body, chatgptMode, false);
      if (validation) { sendJson(res, 400, { message: validation }); return; }
      delete body.category_id;
      if (body.status) {
        const current = await wooRequest("/products/" + productMatch[1]);
        if (!current.response.ok || !isLegaSku(current.data)) {
          sendJson(res, 404, { message: "That product is not an approved LEGA SKU, or it could not be found." });
          return;
        }
        await setApprovalTagForStatus(body, body.status, current.data.tags || []);
      }
      const { response, data } = await wooRequest("/products/" + productMatch[1], "PUT", body);
      sendJson(res, response.status, data);
      return;
    }

    if (productMatch && method === "DELETE") {
      if (chatgptMode) {
        if (requestUrl.searchParams.get("confirm") !== "true") {
          sendJson(res, 400, { message: "Set confirm=true to move the product to the WooCommerce trash. This is not a permanent deletion." });
          return;
        }
        const existing = await wooRequest("/products/" + productMatch[1]);
        if (!existing.response.ok || !isLegaSku(existing.data)) {
          sendJson(res, 404, { message: "That product is not an approved LEGA SKU, or it could not be found." });
          return;
        }
      }
      const { response, data } = await wooRequest("/products/" + productMatch[1] + "?force=false", "DELETE");
      sendJson(res, response.status, data);
      return;
    }

    sendJson(res, 405, { message: "Route or method not supported." }, { Allow: "GET, POST, PUT, PATCH, DELETE" });
  } catch (error) {
    console.error("LEGA WooCommerce admin proxy failed:", error);
    sendJson(res, 502, { message: error instanceof Error ? error.message : "WooCommerce request failed." });
  }
}

async function resolveFile(urlPath) {
  let decoded;
  try { decoded = decodeURIComponent(urlPath); }
  catch { return null; }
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
  } catch { /* fall through to the SPA entry point */ }
  return path.join(publicRoot, "index.html");
}

const server = createServer(async (req, res) => {
  const requestUrl = new URL(req.url || "/", "http://localhost");
  try {
    if (requestUrl.pathname === "/health" && ["GET", "HEAD"].includes(req.method)) {
      sendJson(res, 200, { status: "ok", app: "lega-fashion", storeProxy: "same-origin", adminProxy: "available", chatgptActions: Boolean(process.env.LEGA_CHATGPT_ACTION_TOKEN && process.env.WC_CONSUMER_KEY && process.env.WC_CONSUMER_SECRET) });
      return;
    }
    if (requestUrl.pathname === "/api/payment-config" && req.method === "GET") {
      sendJson(res, 200, { upiConfigured: Boolean(process.env.LEGA_UPI_PAYMENT_URL) });
      return;
    }
    if (requestUrl.pathname === "/api/admin" || requestUrl.pathname.startsWith("/api/admin/")) {
      await proxyWooAdmin(req, res, requestUrl, false);
      return;
    }
    if (requestUrl.pathname === "/api/chatgpt" || requestUrl.pathname.startsWith("/api/chatgpt/")) {
      await proxyWooAdmin(req, res, requestUrl, true);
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
    if (!filePath) { res.writeHead(400); res.end("Bad Request"); return; }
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

server.listen(port, "0.0.0.0", () => console.log("LEGA storefront listening on port " + port));
