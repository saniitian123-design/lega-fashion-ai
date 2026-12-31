import { motion } from "framer-motion";

export default function About() {
  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-5 sm:px-8">
        <section className="mx-auto mb-20 max-w-4xl text-center">
          <p className="mb-5 text-xs tracking-[0.3em] uppercase text-primary">Our story</p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 font-serif text-5xl text-foreground sm:text-6xl md:text-7xl">The LEGA Vision</motion.h1>
          <p className="mb-8 text-lg leading-relaxed text-muted-foreground md:text-xl">
            LEGA is a fashion brand built around personal expression, considered design and the confidence to make every look your own. Based in New Delhi, we bring together contemporary style and a distinctive luxury point of view.
          </p>
          <p className="font-serif text-2xl italic text-primary md:text-3xl">Live Everyday With Glamour And Authenticity.</p>
        </section>
        <section className="mb-24 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="aspect-[4/5] overflow-hidden border border-primary/20 bg-secondary">
            <img src="/images/social-5.png" alt="LEGA fashion editorial" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
          </div>
          <div className="mt-0 aspect-[4/5] overflow-hidden border border-primary/20 bg-secondary md:mt-16">
            <img src="/images/social-4.png" alt="LEGA style editorial" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
          </div>
        </section>
        <section className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center font-serif text-4xl text-foreground">What Defines LEGA</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Individuality", desc: "Style that reflects the person wearing it." },
              { title: "Detail", desc: "A thoughtful eye for finish, form and feeling." },
              { title: "Confidence", desc: "Pieces that help you express yourself." },
              { title: "Creativity", desc: "An open mind towards new ideas and design." },
            ].map((value) => <div key={value.title} className="border-l border-primary/40 py-2 pl-5"><h3 className="mb-3 text-xs tracking-widest uppercase text-primary">{value.title}</h3><p className="text-sm leading-7 text-muted-foreground">{value.desc}</p></div>)}
          </div>
        </section>
      </div>
    </main>
  );
}
