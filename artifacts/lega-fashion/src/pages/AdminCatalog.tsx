import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle2, CircleAlert, LockKeyhole, RefreshCw, Send, Sparkles, Trash2 } from "lucide-react";

type StoreCategory = { id: number; name: string; slug: string };
type StoreProduct = {
  id: number;
  name: string;
  sku?: string;
  regular_price?: string;
  price?: string;
  status: string;
  stock_status?: string;
  categories?: StoreCategory[];
};
type ChatMessage = { role: "assistant" | "user"; text: string; tone?: "success" | "error" };

async function adminRequest<T>(path: string, token: string, method = "GET", payload?: unknown): Promise<T> {
  const response = await fetch(path, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "x-lega-admin-token": token,
    },
    body: payload === undefined ? undefined : JSON.stringify(payload),
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(typeof data.message === "string" ? data.message : "The catalogue request failed.");
  }
  return data as T;
}

const categoryAliases: Record<string, string[]> = {
  bags: ["bag", "handbag"],
  shoes: ["shoe", "sneaker", "footwear"],
  "western-dresses": ["western dress", "dress", "gown"],
  dresses: ["western dress", "dress", "gown"],
  "indian-wear": ["indian wear", "indian suit", "suit", "salwar", "ethnic"],
  bridal: ["bridal", "wedding"],
  limited: ["limited", "exclusive"],
};

export default function AdminCatalog() {
  const [token, setToken] = useState("");
  const [connected, setConnected] = useState(false);
  const [busy, setBusy] = useState(false);
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [categories, setCategories] = useState<StoreCategory[]>([]);
  const [command, setCommand] = useState("");
  const [search, setSearch] = useState("");
  const [upiConfigured, setUpiConfigured] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Welcome to the LEGA catalogue desk. Connect with your private admin token, then tell me which product to add, update or remove. New products are saved as drafts unless you explicitly request publishing.",
    },
  ]);

  const addMessage = (message: ChatMessage) => setMessages((current) => [...current, message]);

  const refreshProducts = async (accessToken = token) => {
    const query = search.trim() ? "?per_page=100&search=" + encodeURIComponent(search.trim()) : "?per_page=100";
    const data = await adminRequest<StoreProduct[]>("/api/admin/products" + query, accessToken);
    setProducts(Array.isArray(data) ? data : []);
  };

  const connect = async (event?: FormEvent) => {
    event?.preventDefault();
    const accessToken = token.trim();
    if (!accessToken) {
      addMessage({ role: "assistant", text: "Enter the private LEGA admin token from Hostinger to unlock product management.", tone: "error" });
      return;
    }
    setBusy(true);
    try {
      const [items, categoryItems] = await Promise.all([
        adminRequest<StoreProduct[]>("/api/admin/products?per_page=100", accessToken),
        adminRequest<StoreCategory[]>("/api/admin/categories", accessToken),
      ]);
      setProducts(Array.isArray(items) ? items : []);
      setCategories(Array.isArray(categoryItems) ? categoryItems : []);
      setConnected(true);
      addMessage({ role: "assistant", text: "Connected securely. Your WooCommerce products and categories are available here.", tone: "success" });
    } catch (error) {
      setConnected(false);
      addMessage({ role: "assistant", text: error instanceof Error ? error.message : "Could not connect to WooCommerce.", tone: "error" });
    } finally {
      setBusy(false);
    }
  };

  const findProduct = (reference: string) => {
    const target = reference.trim().toLowerCase();
    return products.find((product) =>
      String(product.id) === target || (product.sku || "").trim().toLowerCase() === target
    );
  };

  const resolveCategory = (label: string) => {
    const requested = label.trim().toLowerCase();
    const aliases = categoryAliases[requested] || [requested.replace(/-/g, " ")];
    return categories.find((category) => {
      const slug = category.slug.toLowerCase();
      const name = category.name.toLowerCase();
      return aliases.some((alias) => slug.includes(alias) || name.includes(alias));
    });
  };

  const runCommand = async (rawCommand: string) => {
    const parts = rawCommand.split("|").map((part) => part.trim());
    const action = (parts[0] || "").toUpperCase();
    if (!connected || !token.trim()) throw new Error("Connect to the LEGA catalogue first.");
    if (action === "ADD") {
      if (parts.length < 5) throw new Error("Use: ADD | category | product name | price | SKU | image URL (optional) | publish (optional) | instock (optional).");
      const category = resolveCategory(parts[1]);
      if (!category) throw new Error("I could not match that category to WooCommerce. Check Products → Categories in WordPress, then try Bags, Shoes, Western Dresses, Indian Wear or Bridal.");
      const price = Number(parts[3].replace(/[₹,\s]/g, ""));
      if (!parts[2] || !Number.isFinite(price) || price <= 0 || !parts[4]) {
        throw new Error("A product name, positive INR price and unique SKU are required.");
      }
      const imageUrl = parts[5] || "";
      if (imageUrl && !/^https:\/\//i.test(imageUrl)) {
        throw new Error("Product image links must start with https://. Upload the photo to WordPress Media first, then paste its file URL.");
      }
      const status = (parts[6] || "draft").toLowerCase() === "publish" ? "publish" : "draft";
      const stockStatus = (parts[7] || "outofstock").toLowerCase() === "instock" ? "instock" : "outofstock";
      const payload: Record<string, unknown> = {
        name: parts[2],
        type: "simple",
        regular_price: price.toFixed(2),
        sku: parts[4],
        status,
        stock_status: stockStatus,
        categories: [{ id: category.id }],
      };
      if (imageUrl) payload.images = [{ src: imageUrl }];
      const product = await adminRequest<StoreProduct>("/api/admin/products", token, "POST", payload);
      await refreshProducts();
      return "Created “" + product.name + "” (SKU " + (product.sku || parts[4]) + ") at ₹" + price.toLocaleString("en-IN") + ". Status: " + status + "; stock: " + stockStatus + ".";
    }

    if (action === "UPDATE") {
      if (parts.length < 4) throw new Error("Use: UPDATE | SKU or product ID | PRICE or NAME or STATUS or STOCK | new value.");
      const product = findProduct(parts[1]);
      if (!product) throw new Error("I could not find that SKU or product ID in the current WooCommerce catalogue.");
      const field = parts[2].toUpperCase();
      const value = parts.slice(3).join(" | ");
      let payload: Record<string, unknown>;
      if (field === "PRICE") {
        const price = Number(value.replace(/[₹,\s]/g, ""));
        if (!Number.isFinite(price) || price <= 0) throw new Error("Enter a valid positive INR price.");
        payload = { regular_price: price.toFixed(2) };
      } else if (field === "NAME") {
        if (!value) throw new Error("Enter the new product name.");
        payload = { name: value };
      } else if (field === "STATUS") {
        const status = value.toLowerCase();
        if (status !== "publish" && status !== "draft") throw new Error("Status must be publish or draft.");
        payload = { status };
      } else if (field === "STOCK") {
        const stock = value.toLowerCase();
        if (stock !== "instock" && stock !== "outofstock" && stock !== "onbackorder") {
          throw new Error("Stock must be instock, outofstock or onbackorder.");
        }
        payload = { stock_status: stock };
      } else {
        throw new Error("Supported update fields are PRICE, NAME, STATUS and STOCK.");
      }
      await adminRequest<StoreProduct>("/api/admin/products/" + product.id, token, "PUT", payload);
      await refreshProducts();
      return "Updated “" + product.name + "”. " + field + " is now " + value + ".";
    }

    if (action === "REMOVE") {
      if (parts.length < 3 || parts[2].toUpperCase() !== "CONFIRM") {
        throw new Error("To prevent accidental deletion, use: REMOVE | SKU or product ID | CONFIRM.");
      }
      const product = findProduct(parts[1]);
      if (!product) throw new Error("I could not find that SKU or product ID.");
      await adminRequest<{ deleted: boolean }>("/api/admin/products/" + product.id, token, "DELETE");
      await refreshProducts();
      return "Removed “" + product.name + "” (SKU " + (product.sku || "not set") + ") from WooCommerce.";
    }

    throw new Error("I didn't recognise that action. Start with ADD, UPDATE or REMOVE, using the examples below.");
  };

  const send = async (event: FormEvent) => {
    event.preventDefault();
    const raw = command.trim();
    if (!raw || busy) return;
    setCommand("");
    addMessage({ role: "user", text: raw });
    setBusy(true);
    try {
      const result = await runCommand(raw);
      addMessage({ role: "assistant", text: result, tone: "success" });
    } catch (error) {
      addMessage({ role: "assistant", text: error instanceof Error ? error.message : "The request could not be completed.", tone: "error" });
    } finally {
      setBusy(false);
    }
  };

  const visibleProducts = products.filter((product) => {
    const value = (product.name + " " + (product.sku || "")).toLowerCase();
    return value.includes(search.trim().toLowerCase());
  });

  return (
    <main className="min-h-screen bg-[#090807] px-4 pb-16 pt-24 text-[#f4eee1] sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between border-b border-[#b99542]/25 pb-5">
          <Link href="/">
            <span className="inline-flex cursor-pointer items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#d5b45e] hover:text-white">
              <ArrowLeft className="h-4 w-4" /> Back to LEGA
            </span>
          </Link>
          <span className="text-[10px] uppercase tracking-[0.24em] text-white/40">Private workspace</span>
        </div>

        <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#d5b45e]">
              <Sparkles className="h-4 w-4" /> LEGA Atelier · Catalogue desk
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl">Your collection, in your words.</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">
              Add new products, adjust prices, update stock or remove a listing through a private chat connected to WooCommerce.
            </p>
          </div>
          <div className="rounded-xl border border-[#b99542]/30 bg-[#17130f] px-5 py-4">
            <div className="flex items-center gap-2 text-sm">
              {connected ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <LockKeyhole className="h-4 w-4 text-[#d5b45e]" />}
              <span>{connected ? "WooCommerce connected" : "Secure admin connection"}</span>
            </div>
            <p className="mt-1 text-xs text-white/45">{products.length} catalogue products loaded</p>
          </div>
        </div>

        <div className="mb-6 rounded-2xl border border-[#b99542]/25 bg-[#15110d] p-4 sm:p-5">
          <form onSubmit={connect} className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="block">
              <span className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-white/45">Private LEGA admin token</span>
              <input
                type="password"
                autoComplete="off"
                value={token}
                onChange={(event) => setToken(event.target.value)}
                placeholder="Enter the token set in Hostinger"
                className="h-12 w-full rounded-lg border border-white/10 bg-black/35 px-4 text-sm outline-none transition focus:border-[#c8a34a]"
              />
            </label>
            <button disabled={busy} className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#c9a64a] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-[#e2c56e] disabled:opacity-50">
              <LockKeyhole className="h-4 w-4" /> {busy ? "Connecting…" : connected ? "Reconnect" : "Unlock catalogue"}
            </button>
          </form>
          <p className="mt-3 text-xs text-white/40">
            This token is held only in this browser session. WooCommerce API keys remain on the Hostinger server and are never sent to the page.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <section className="overflow-hidden rounded-2xl border border-[#b99542]/25 bg-[#100e0c]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <h2 className="font-serif text-2xl">LEGA Product Assistant</h2>
                <p className="mt-1 text-xs text-white/45">Structured chat commands · private to your admin token</p>
              </div>
              <Sparkles className="h-5 w-5 text-[#d5b45e]" />
            </div>
            <div className="flex h-[390px] flex-col gap-3 overflow-y-auto p-4 sm:p-5">
              {messages.map((message, index) => (
                <div key={index} className={"flex " + (message.role === "user" ? "justify-end" : "justify-start")}>
                  <div className={
                    "max-w-[92%] rounded-xl px-4 py-3 text-sm leading-6 " +
                    (message.role === "user"
                      ? "bg-[#c9a64a] text-black"
                      : message.tone === "error"
                        ? "border border-red-400/25 bg-red-950/30 text-red-100"
                        : message.tone === "success"
                          ? "border border-emerald-400/25 bg-emerald-950/25 text-emerald-50"
                          : "border border-white/10 bg-white/[0.045] text-white/80")
                  }>
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={send} className="border-t border-white/10 p-4 sm:p-5">
              <label className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-white/40">Send a catalogue command</label>
              <div className="flex gap-2">
                <input
                  value={command}
                  onChange={(event) => setCommand(event.target.value)}
                  placeholder="ADD | bags | LEGA shoulder bag | 1399 | LEGA-BAG-001"
                  className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none focus:border-[#c8a34a]"
                />
                <button disabled={busy || !command.trim()} aria-label="Send product command" className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#c9a64a] text-black disabled:opacity-40">
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 grid gap-2 text-xs text-white/50">
                <p><span className="text-[#d5b45e]">ADD</span> | bags | Product name | 1399 | SKU | image URL (optional) | publish (optional) | instock (optional)</p>
                <p><span className="text-[#d5b45e]">UPDATE</span> | SKU | PRICE | 1599</p>
                <p><span className="text-[#d5b45e]">UPDATE</span> | SKU | STOCK | instock</p>
                <p><span className="text-[#d5b45e]">REMOVE</span> | SKU | CONFIRM</p>
              </div>
            </form>
          </section>

          <section className="rounded-2xl border border-[#b99542]/25 bg-[#100e0c]">
            <div className="flex flex-col gap-3 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-serif text-2xl">Current catalogue</h2>
                <p className="mt-1 text-xs text-white/45">Live WooCommerce product records</p>
              </div>
              <button onClick={() => refreshProducts().catch((error) => addMessage({ role: "assistant", text: error.message, tone: "error" }))} disabled={!connected || busy} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#b99542]/35 px-4 text-xs uppercase tracking-[0.12em] text-[#d5b45e] disabled:opacity-40">
                <RefreshCw className="h-3.5 w-3.5" /> Refresh
              </button>
            </div>
            <div className="p-4">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by product name or SKU"
                className="mb-4 h-11 w-full rounded-lg border border-white/10 bg-black/35 px-4 text-sm outline-none focus:border-[#c8a34a]"
              />
              <div className="max-h-[520px] space-y-2 overflow-y-auto">
                {!connected && (
                  <div className="rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-white/45">
                    Unlock the catalogue to see your products.
                  </div>
                )}
                {connected && visibleProducts.length === 0 && (
                  <div className="rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-white/45">
                    No matching products were found.
                  </div>
                )}
                {visibleProducts.map((product) => (
                  <div key={product.id} className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm text-white">{product.name}</p>
                      <p className="mt-1 text-[11px] text-white/40">{product.sku || "SKU not set"} · {product.status} · {product.stock_status || "stock not set"}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm text-[#e2c56e]">₹{Number(product.regular_price || product.price || 0).toLocaleString("en-IN")}</p>
                      <p className="text-[10px] text-white/35">ID {product.id}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-start gap-2 rounded-lg border border-amber-300/15 bg-amber-300/[0.04] p-3 text-xs leading-5 text-amber-100/65">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#d5b45e]" />
                New products default to Draft and Out of stock unless your command explicitly says publish and instock. Confirm product details and inventory before publishing.
              </div>
              <div className="mt-4 rounded-lg border border-white/10 bg-black/25 p-3 text-xs text-white/50">
                <p className="font-semibold text-white/75">UPI payment setup</p>
                <p className="mt-1">Payment methods are controlled by WooCommerce checkout. Add a verified UPI gateway in WooCommerce → Settings → Payments; a standalone UPI link does not automatically confirm orders.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
