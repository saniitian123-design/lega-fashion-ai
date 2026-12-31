import { Crown, Diamond, Sparkles } from "lucide-react";

const benefits = [
  { icon: Sparkles, title: "Personal styling", detail: "Get help selecting looks for your style and occasion." },
  { icon: Crown, title: "Private previews", detail: "Ask to be notified about new collections and special releases." },
  { icon: Diamond, title: "Bespoke enquiries", detail: "Discuss custom requests and one-to-one consultations with our team." },
];

export default function Membership() {
  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-5 sm:px-8">
        <header className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-5 text-xs tracking-[0.3em] uppercase text-primary">A closer connection</p>
          <h1 className="mb-6 font-serif text-5xl text-foreground sm:text-6xl md:text-7xl">The LEGA Society</h1>
          <p className="text-sm leading-7 text-muted-foreground sm:text-base">A personal connection to the LEGA world, with styling support, collection updates and bespoke conversations.</p>
        </header>
        <section className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, detail }) => (
            <article key={title} className="border border-primary/20 bg-card p-8 text-center">
              <Icon className="mx-auto mb-6 h-9 w-9 text-primary" />
              <h2 className="mb-4 font-serif text-2xl text-foreground">{title}</h2>
              <p className="text-sm leading-7 text-muted-foreground">{detail}</p>
            </article>
          ))}
        </section>
        <section className="mx-auto mt-14 max-w-2xl border border-primary/30 bg-secondary/30 p-8 text-center sm:p-12">
          <h2 className="mb-4 font-serif text-3xl text-foreground">Interested in joining?</h2>
          <p className="mb-8 text-sm leading-7 text-muted-foreground">Membership benefits and any applicable fees are being finalised. Contact our team for confirmed details before signing up.</p>
          <a href="https://wa.me/918420446661?text=Hello%20LEGA%2C%20I%20am%20interested%20in%20LEGA%20Society%20membership." target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center bg-primary px-8 text-xs tracking-widest uppercase text-primary-foreground">Enquire about membership</a>
        </section>
      </div>
    </main>
  );
}
