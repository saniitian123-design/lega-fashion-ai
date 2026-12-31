import { useMemo, useState } from "react";
import { MessageCircle, Sparkles } from "lucide-react";

export default function AIStylist() {
  const [occasion, setOccasion] = useState("Wedding guest");
  const [style, setStyle] = useState("Elegant and timeless");
  const [colour, setColour] = useState("Open to suggestions");
  const [notes, setNotes] = useState("");

  const message = useMemo(() => [
    "Hello LEGA, I would like personal styling assistance.",
    "Occasion: " + occasion,
    "Preferred style: " + style,
    "Colour preference: " + colour,
    "Additional details: " + (notes.trim() || "Please advise me."),
  ].join("\n"), [occasion, style, colour, notes]);

  const url = "https://wa.me/918420446661?text=" + encodeURIComponent(message);

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto max-w-5xl px-5 sm:px-8">
        <header className="mb-14 text-center">
          <Sparkles className="mx-auto mb-5 h-8 w-8 text-primary" />
          <p className="mb-3 text-xs tracking-[0.3em] uppercase text-primary">A personal style conversation</p>
          <h1 className="mb-5 font-serif text-5xl text-foreground sm:text-6xl">LEGA Style Concierge</h1>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground">Tell us about the look you have in mind. We will prepare your enquiry so our team can help with styling and current collection options. Automated AI recommendations are not connected yet.</p>
        </header>

        <section className="mx-auto max-w-3xl border border-primary/20 bg-card p-7 sm:p-10">
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="space-y-2 text-xs tracking-widest uppercase text-muted-foreground">Occasion
              <select value={occasion} onChange={e => setOccasion(e.target.value)} className="mt-2 h-12 w-full border border-primary/20 bg-secondary/30 px-3 text-sm normal-case tracking-normal text-foreground">
                {["Wedding guest", "Office and work", "Evening event", "Everyday wear", "Festive celebration", "Travel", "Bridal"].map(x => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label className="space-y-2 text-xs tracking-widest uppercase text-muted-foreground">Style direction
              <select value={style} onChange={e => setStyle(e.target.value)} className="mt-2 h-12 w-full border border-primary/20 bg-secondary/30 px-3 text-sm normal-case tracking-normal text-foreground">
                {["Elegant and timeless", "Modern and minimal", "Bold and statement", "Soft and romantic", "Classic occasionwear", "Please guide me"].map(x => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label className="space-y-2 text-xs tracking-widest uppercase text-muted-foreground sm:col-span-2">Colour preference
              <select value={colour} onChange={e => setColour(e.target.value)} className="mt-2 h-12 w-full border border-primary/20 bg-secondary/30 px-3 text-sm normal-case tracking-normal text-foreground">
                {["Open to suggestions", "Black", "Ivory and white", "Gold and champagne", "Pastels", "Jewel tones", "Other / discuss with stylist"].map(x => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label className="space-y-2 text-xs tracking-widest uppercase text-muted-foreground sm:col-span-2">Anything else we should know?
              <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={5} placeholder="Share your preferred fit, budget range, size or inspiration..." className="mt-2 w-full resize-y border border-primary/20 bg-secondary/30 px-3 py-3 text-sm normal-case tracking-normal text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40" />
            </label>
          </div>
          <a href={url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex h-14 w-full items-center justify-center gap-2 bg-primary px-6 text-xs tracking-widest uppercase text-primary-foreground"><MessageCircle className="h-4 w-4" /> Send styling enquiry</a>
          <p className="mt-4 text-center text-[11px] leading-5 text-muted-foreground">Your selections will open in WhatsApp for you to review and send.</p>
        </section>
      </div>
    </main>
  );
}
