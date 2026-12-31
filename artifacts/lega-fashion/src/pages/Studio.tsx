import { useMemo, useState } from "react";
import { Palette, Scissors, Sparkles, MessageCircle } from "lucide-react";

const palettes = [
  { name: "Midnight Black", hex: "#080808" }, { name: "Molten Gold", hex: "#D4AF37" },
  { name: "Champagne", hex: "#E8D5A3" }, { name: "Pearl White", hex: "#F5F2E9" },
  { name: "Deep Amethyst", hex: "#35213F" }, { name: "Emerald Noir", hex: "#12382A" },
  { name: "Sapphire Night", hex: "#182747" },
];

export default function Studio() {
  const [category, setCategory] = useState("Dress");
  const [fabric, setFabric] = useState("Silk");
  const [color, setColor] = useState("Midnight Black");
  const [occasion, setOccasion] = useState("Evening");
  const [silhouette, setSilhouette] = useState("Elegant and flowing");
  const [details, setDetails] = useState("");

  const brief = useMemo(() => [
    "Hello LEGA, I would like to discuss a custom design.",
    "Category: " + category,
    "Fabric preference: " + fabric,
    "Colour: " + color,
    "Occasion: " + occasion,
    "Silhouette: " + silhouette,
    "Additional details: " + (details.trim() || "To discuss"),
  ].join("\n"), [category, fabric, color, occasion, silhouette, details]);

  const enquiryUrl = "https://wa.me/918420446661?text=" + encodeURIComponent(brief);

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-5 sm:px-8">
        <header className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 text-xs tracking-[0.3em] uppercase text-primary">Your idea, your signature</p>
          <h1 className="mb-5 font-serif text-5xl text-foreground sm:text-6xl">LEGA Design Studio</h1>
          <p className="text-sm leading-7 text-muted-foreground sm:text-base">Build a design brief with your preferred details and send it to our team. This is a consultation tool, not an AI image generator or live 3D preview.</p>
        </header>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-8 border border-border bg-card p-6 sm:p-9">
            <div>
              <h2 className="mb-4 flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-primary"><Sparkles className="h-4 w-4" /> What would you like to create?</h2>
              <div className="grid grid-cols-3 gap-2">
                {["Dress", "Shoes", "Bag"].map(item => <button type="button" key={item} onClick={() => setCategory(item)} className={`border px-3 py-3 text-xs tracking-widest uppercase transition-colors ${category === item ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}>{item}</button>)}
              </div>
            </div>
            <div>
              <h2 className="mb-4 flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-primary"><Scissors className="h-4 w-4" /> Fabric preference</h2>
              <select value={fabric} onChange={e => setFabric(e.target.value)} className="h-12 w-full border border-primary/20 bg-secondary/30 px-3 text-sm text-foreground">
                {["Silk", "Satin", "Velvet", "Cotton", "Leather", "Premium blends", "Please advise"].map(x => <option key={x}>{x}</option>)}
              </select>
            </div>
            <div>
              <h2 className="mb-4 flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-primary"><Palette className="h-4 w-4" /> Colour palette</h2>
              <div className="flex flex-wrap gap-3">
                {palettes.map(item => <button key={item.name} type="button" onClick={() => setColor(item.name)} aria-label={item.name} aria-pressed={color === item.name} title={item.name} className={`h-10 w-10 rounded-full border-2 transition-transform ${color === item.name ? "scale-110 border-primary ring-2 ring-primary/30 ring-offset-2 ring-offset-background" : "border-transparent"}`} style={{ backgroundColor: item.hex }} />)}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{color}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-xs tracking-widest uppercase text-muted-foreground">Occasion
                <select value={occasion} onChange={e => setOccasion(e.target.value)} className="mt-2 h-12 w-full border border-primary/20 bg-secondary/30 px-3 text-sm normal-case tracking-normal text-foreground">
                  {["Everyday", "Office", "Evening", "Wedding", "Festive", "Travel"].map(x => <option key={x}>{x}</option>)}
                </select>
              </label>
              <label className="space-y-2 text-xs tracking-widest uppercase text-muted-foreground">Silhouette
                <select value={silhouette} onChange={e => setSilhouette(e.target.value)} className="mt-2 h-12 w-full border border-primary/20 bg-secondary/30 px-3 text-sm normal-case tracking-normal text-foreground">
                  {["Elegant and flowing", "Structured and tailored", "Minimal and timeless", "Statement and dramatic", "Please advise"].map(x => <option key={x}>{x}</option>)}
                </select>
              </label>
            </div>
            <label className="block space-y-2 text-xs tracking-widest uppercase text-muted-foreground">Additional details
              <textarea value={details} onChange={e => setDetails(e.target.value)} rows={4} placeholder="Tell us about your preferred fit, inspiration, size or design details..." className="mt-2 w-full resize-y border border-primary/20 bg-secondary/30 px-3 py-3 text-sm normal-case tracking-normal text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40" />
            </label>
          </section>

          <aside className="flex flex-col justify-between border border-primary/20 bg-secondary/20 p-7 sm:p-9">
            <div>
              <p className="mb-3 text-xs tracking-[0.25em] uppercase text-primary">Your design brief</p>
              <h2 className="mb-6 font-serif text-3xl text-foreground">A starting point for something personal.</h2>
              <div className="space-y-4 border-y border-primary/15 py-6 text-sm">
                <BriefLine label="Category" value={category} />
                <BriefLine label="Fabric" value={fabric} />
                <BriefLine label="Colour" value={color} />
                <BriefLine label="Occasion" value={occasion} />
                <BriefLine label="Silhouette" value={silhouette} />
                {details.trim() && <BriefLine label="Notes" value={details} />}
              </div>
              <p className="mt-6 text-xs leading-6 text-muted-foreground">Our team will review your preferences and confirm what can be made, along with timeline and pricing, before you decide to proceed.</p>
            </div>
            <a href={enquiryUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex h-14 items-center justify-center gap-2 bg-primary px-6 text-xs tracking-widest uppercase text-primary-foreground"><MessageCircle className="h-4 w-4" /> Send design brief on WhatsApp</a>
          </aside>
        </div>
      </div>
    </main>
  );
}

function BriefLine({ label, value }: { label: string; value: string }) {
  return <div className="flex items-start justify-between gap-4"><span className="shrink-0 text-xs uppercase tracking-widest text-muted-foreground">{label}</span><span className="text-right text-foreground">{value}</span></div>;
}
