import { useEffect } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoldParticles } from "@/components/GoldParticles";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const marqueeValues = [
    "Luxury", "Authenticity", "Confidence", "Premium Craftsmanship", 
    "AI Innovation", "Personalization", "Elegance", "Timeless Design"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src="/images/hero-bg.png" 
            alt="LEGA Fashion Luxury" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <GoldParticles />
        
        <motion.div 
          style={{ y, opacity }}
          className="relative z-20 flex flex-col items-center text-center px-4 max-w-4xl"
        >
          <motion.img
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="/images/lega-logo.svg"
            alt="LEGA — Live Everyday With Glamour And Authenticity"
            className="w-[min(82vw,520px)] max-h-[48vh] object-contain mb-7 drop-shadow-[0_0_32px_rgba(212,175,55,0.28)]"
            fetchPriority="high"
          />
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-sm md:text-base text-muted-foreground uppercase tracking-[0.3em] mb-12"
          >
            Fashion That Defines You
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
          >
            <Link href="/collections">
              <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-sm tracking-widest uppercase rounded-none">
                Enter The LEGA World
              </Button>
            </Link>
            <Link href="/studio">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10 h-14 px-8 text-sm tracking-widest uppercase rounded-none">
                Design Your Style With AI
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-primary/50 animate-bounce"
        >
          <span className="text-[10px] tracking-widest uppercase mb-2">Scroll to discover</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </section>

      {/* Featured Collections */}
      <section className="py-32 relative overflow-hidden bg-background">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Curated Elegance</h2>
              <p className="text-muted-foreground max-w-lg">Discover pieces crafted with precision, designed to elevate your everyday authenticity.</p>
            </div>
            <Link href="/collections">
              <Button variant="ghost" className="text-primary hover:bg-primary/10 hidden md:flex items-center gap-2 tracking-widest uppercase text-xs">
                View All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeaturedCard 
              title="Dresses" 
              image="/images/dress-featured.png" 
              href="/dresses"
              delay={0}
            />
            <FeaturedCard 
              title="Shoes" 
              image="/images/shoes-featured.png" 
              href="/shoes"
              delay={0.2}
            />
            <FeaturedCard 
              title="Bags" 
              image="/images/bags-featured.png" 
              href="/bags"
              delay={0.4}
            />
          </div>
          
          <div className="mt-8 flex justify-center md:hidden">
            <Link href="/collections">
              <Button variant="outline" className="border-primary/50 text-primary w-full tracking-widest uppercase text-xs h-12 rounded-none">
                View All Collections
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* AI Studio Teaser */}
      <section className="py-32 relative border-y border-primary/10 bg-secondary/30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05),transparent_50%)] pointer-events-none" />
        <div className="container mx-auto px-6 text-center max-w-3xl relative z-10">
          <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase mb-4 block">The Future Of Fashion</span>
          <h2 className="font-serif text-4xl md:text-6xl text-foreground mb-8">Create a Look That Is Yours</h2>
          <p className="text-muted-foreground text-lg mb-10">
            Share your preferred fabric, colour and silhouette with the LEGA team. We will discuss your ideas, design possibilities and next steps with you.
          </p>
          <Link href="/studio">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm tracking-widest uppercase rounded-none shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              Enter The Studio
            </Button>
          </Link>
        </div>
      </section>

      {/* Style discovery */}
      <section className="py-28 container mx-auto px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-4 block text-xs tracking-[0.25em] uppercase text-primary">Find your expression</span>
          <h2 className="mb-5 font-serif text-4xl text-foreground md:text-5xl">A World of LEGA</h2>
          <p className="text-muted-foreground leading-relaxed">Explore the collections and speak with our team about current pieces, styling and personal requests.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {[
            { title: "Dresses", href: "/dresses", image: "/images/dress-featured.png" },
            { title: "Shoes", href: "/shoes", image: "/images/shoes-featured.png" },
            { title: "Bags", href: "/bags", image: "/images/bags-featured.png" },
          ].map((item) => (
            <Link key={item.href} href={item.href}>
              <span className="group relative block aspect-[4/5] overflow-hidden border border-primary/20">
                <img src={item.image} alt={`Explore LEGA ${item.title}`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-6 left-6 font-serif text-3xl text-white">{item.title}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className="py-8 bg-primary text-primary-foreground overflow-hidden flex border-y border-primary/50">
        <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          {[...marqueeValues, ...marqueeValues].map((val, i) => (
            <div key={i} className="flex items-center">
              <span className="text-lg md:text-2xl font-serif tracking-wider uppercase px-8">{val}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/50 mx-4"></span>
            </div>
          ))}
        </div>
      </div>

      {/* Social Wall */}
      <section className="py-32 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-foreground mb-4">The LEGA Community</h2>
          <p className="text-muted-foreground tracking-widest uppercase text-sm">@legafashion__</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className="aspect-square bg-secondary/50 relative overflow-hidden group cursor-pointer border border-primary/10"
            >
              <img 
                src={`/images/social-${i}.png`} 
                alt={`Social ${i}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-primary tracking-widest uppercase text-[10px]">View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

function FeaturedCard({ title, image, href, delay }: { title: string, image: string, href: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay }}
    >
      <Link href={href}>
        <div className="group relative aspect-[3/4] overflow-hidden bg-secondary border border-border hover:border-primary/50 transition-colors cursor-pointer">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover opacity-70 transition-transform duration-1000 group-hover:scale-110 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
            <h3 className="font-serif text-3xl text-foreground group-hover:text-primary transition-colors">{title}</h3>
            <span className="text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
              <ArrowRight className="w-6 h-6" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function TierCard({ title, subtitle, desc, color, glow, featured = false }: any) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`relative p-10 border ${color} bg-card flex flex-col items-center text-center transition-all duration-500`}
      style={{ boxShadow: featured ? `0 0 40px ${glow}` : 'none' }}
    >
      {featured && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 text-[10px] tracking-widest uppercase font-bold">
          Signature
        </div>
      )}
      <h3 className="text-sm text-primary tracking-[0.2em] mb-2">{title}</h3>
      <h4 className="font-serif text-2xl text-foreground mb-6">{subtitle}</h4>
      <div className={`w-12 h-[1px] bg-primary/30 mb-6`} />
      <p className="text-muted-foreground text-sm leading-relaxed mb-8">{desc}</p>
      <Button variant={featured ? "default" : "outline"} className={`mt-auto w-full rounded-none ${featured ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border-primary/50 text-primary hover:bg-primary/10'}`}>
        Explore Tier
      </Button>
    </motion.div>
  );
}
