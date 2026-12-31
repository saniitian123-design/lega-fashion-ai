import { Camera, ShieldCheck, Sparkles } from "lucide-react";

export default function VirtualTryon() {
  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto max-w-5xl px-5 sm:px-8">
        <header className="mb-14 text-center">
          <p className="mb-5 text-xs tracking-[0.3em] uppercase text-primary">A new way to explore style</p>
          <h1 className="mb-6 font-serif text-5xl text-foreground sm:text-6xl">Virtual Try-On</h1>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">We are preparing a virtual fitting experience for LEGA. Photo upload, body mapping and garment rendering are not available yet.</p>
        </header>
        <section className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden border border-primary/20 bg-secondary/20 p-8">
            <img src="/images/hero-bg.png" alt="LEGA fashion editorial" className="absolute inset-0 h-full w-full object-cover opacity-35" />
            <div className="absolute inset-0 bg-gradient-to-br from-background/40 to-background/90" />
            <div className="relative z-10 max-w-sm text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-primary/40 bg-background/70"><Camera className="h-7 w-7 text-primary" /></div>
              <h2 className="mb-3 font-serif text-3xl text-foreground">Your fitting room, reimagined</h2>
              <p className="text-sm leading-7 text-muted-foreground">The interactive fitting technology is in development. No photo is uploaded or analysed on this page.</p>
            </div>
          </div>
          <div className="flex flex-col justify-center border border-border bg-card p-8 sm:p-10">
            <div className="mb-8 flex items-center gap-3"><ShieldCheck className="h-6 w-6 text-primary" /><h2 className="font-serif text-2xl text-foreground">Designed with care</h2></div>
            <ul className="space-y-5 text-sm leading-7 text-muted-foreground">
              <li><strong className="text-foreground">Private by design.</strong> We will explain photo handling and consent before any upload feature is enabled.</li>
              <li><strong className="text-foreground">Real product previews.</strong> Garment try-on will require a connected product catalogue and working rendering service.</li>
              <li><strong className="text-foreground">Personal assistance.</strong> Our team can currently help with sizing and styling enquiries.</li>
            </ul>
            <a href="https://wa.me/918420446661?text=Hello%20LEGA%2C%20I%20would%20like%20help%20with%20sizing%20and%20styling." target="_blank" rel="noopener noreferrer" className="mt-9 inline-flex h-12 items-center justify-center gap-2 bg-primary px-6 text-xs tracking-widest uppercase text-primary-foreground"><Sparkles className="h-4 w-4" /> Ask a LEGA stylist</a>
          </div>
        </section>
      </div>
    </main>
  );
}
