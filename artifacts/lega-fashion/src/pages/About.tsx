import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-[#090807] pb-24 pt-28 text-[#f5efe4]">
      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[.95fr_1.05fr] lg:px-14">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
          <p className="mb-5 text-[9px] uppercase tracking-[.38em] text-[#c9a65b]">A BharatGlobalX brand · New Delhi</p>
          <h1 className="font-serif text-6xl font-light leading-[.94] tracking-[-.04em] sm:text-8xl">The art of<br/><i className="text-[#c9a65b]">being LEGA.</i></h1>
          <p className="mt-8 max-w-xl text-sm leading-8 text-[#d8cdbb]/70">LEGA is a fashion and lifestyle destination for bags, shoes, western dresses and Indian wear. We believe personal style should feel expressive, considered and entirely your own.</p>
          <p className="mt-6 max-w-xl font-serif text-2xl italic text-[#e8d7b5]">“Live everyday with glamour and authenticity.”</p>
          <Link href="/collections" className="mt-9 inline-flex h-12 items-center gap-3 bg-[#c9a65b] px-7 text-[9px] font-semibold uppercase tracking-[.2em] text-[#090807] transition hover:bg-[#e4ca8b]">Explore LEGA <ArrowUpRight className="h-4 w-4"/></Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="relative">
          <div className="absolute -inset-3 rotate-2 border border-[#c9a65b]/30"/>
          <div className="relative aspect-[4/5] max-h-[760px] overflow-hidden bg-[#17110b]">
            <img src="/images/lega-signature-model.webp?v=20261229-3" alt="LEGA signature campaign model in the floral dress collection" className="h-full w-full object-cover object-[center_24%]" loading="eager" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/images/lega-model-1.webp"; }}/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/5"/>
            <p className="absolute bottom-5 left-5 text-[8px] uppercase tracking-[.3em] text-white/85">The LEGA woman · Signature campaign</p>
          </div>
        </motion.div>
      </section>
      <section className="mx-auto mt-28 max-w-[1440px] border-t border-[#c9a65b]/20 px-5 pt-16 sm:px-8 lg:px-14">
        <p className="mb-4 text-center text-[9px] uppercase tracking-[.38em] text-[#c9a65b]"><Sparkles className="mr-2 inline h-3 w-3"/> The LEGA philosophy</p>
        <h2 className="text-center font-serif text-5xl font-light sm:text-6xl">A signature in every detail.</h2>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01","Personal style","Pieces that let your individuality take the lead."],
            ["02","Considered design","Thoughtful details, shapes and finishing."],
            ["03","Everyday glamour","Fashion made to move naturally from day to evening."],
            ["04","Authenticity","A brand built around confidence and self-expression."]
          ].map(([number,title,description]) => <div key={number} className="border-t border-[#c9a65b]/40 pt-5"><span className="text-[9px] tracking-[.25em] text-[#c9a65b]">{number}</span><h3 className="mt-5 font-serif text-2xl">{title}</h3><p className="mt-3 text-xs leading-6 text-white/45">{description}</p></div>)}
        </div>
      </section>
    </div>
  );
}
