import { motion } from "framer-motion";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        
        {/* Story Section */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-foreground mb-8"
          >
            The LEGA Vision
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8"
          >
            LEGA Fashion represents the future of luxury fashion where timeless elegance meets artificial intelligence. Based in New Delhi, we are redefining how authenticity is expressed through garments.
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-primary font-serif text-2xl md:text-3xl italic"
          >
            "Every design is crafted to empower confidence, beauty, and authenticity."
          </motion.p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          <div className="aspect-[4/5] bg-secondary border border-primary/20 relative overflow-hidden group">
            <img src="/images/social-6.png" alt="LEGA Fashion Editorial" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000" />
          </div>
          <div className="aspect-[4/5] md:mt-16 bg-secondary border border-primary/20 relative overflow-hidden group">
            <img src="/images/social-4.png" alt="LEGA Fashion Editorial" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000" />
          </div>
        </div>

        {/* Values Section */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-foreground mb-16">Our Pillars</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto text-left">
            {[
              { title: "Luxury", desc: "Uncompromising quality in every thread." },
              { title: "Authenticity", desc: "Designs that reflect your true self." },
              { title: "AI Innovation", desc: "Technology serving human creativity." },
              { title: "Craftsmanship", desc: "Masterful execution by expert artisans." }
            ].map((value, i) => (
              <div key={i} className="border-l border-primary/30 pl-4 py-2 hover:border-primary transition-colors">
                <h3 className="text-primary tracking-widest uppercase text-sm mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
