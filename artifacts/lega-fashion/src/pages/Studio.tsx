import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wand2, RefreshCw, Scissors, Palette, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Studio() {
  const [activeTab, setActiveTab] = useState("Dresses");
  const [selections, setSelections] = useState({
    fabric: "Silk",
    color: "Midnight Black",
    neck: "V-Neck",
    sleeve: "Sleeveless",
    occasion: "Evening",
    length: "Floor",
    embroidery: "Gold Thread",
  });

  const fabrics = ["Silk", "Satin", "Velvet", "Cotton", "Leather", "Premium Blends"];
  const colors = [
    { name: "Midnight Black", hex: "#050505" },
    { name: "Molten Gold", hex: "#D4AF37" },
    { name: "Champagne", hex: "#E8D5A3" },
    { name: "Obsidian", hex: "#111111" },
    { name: "Pearl White", hex: "#F5F5F0" },
    { name: "Deep Amethyst", hex: "#2B1B3D" },
    { name: "Emerald Noir", hex: "#0A2219" },
    { name: "Sapphire Night", hex: "#0F172A" }
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-6 h-full">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-6xl text-foreground mb-4"
          >
            AI Fashion Studio
          </motion.h1>
          <p className="text-muted-foreground tracking-widest uppercase text-sm">Design Your Authenticity</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-250px)] min-h-[700px]">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex bg-secondary/50 p-1 rounded-sm border border-primary/10">
              {["Dresses", "Shoes", "Handbags"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 text-sm tracking-widest uppercase transition-all duration-300 ${
                    activeTab === tab 
                      ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(212,175,55,0.2)]" 
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex-1 bg-card border border-border p-6 overflow-y-auto custom-scrollbar">
              <div className="space-y-8">
                {/* Fabric */}
                <div>
                  <h3 className="text-xs tracking-[0.2em] uppercase text-primary mb-4 flex items-center gap-2">
                    <Scissors className="w-4 h-4" /> Fabric Selection
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {fabrics.map((f) => (
                      <button
                        key={f}
                        onClick={() => setSelections({...selections, fabric: f})}
                        className={`px-4 py-2 text-xs tracking-wider border transition-all ${
                          selections.fabric === f
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-primary/20 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color */}
                <div>
                  <h3 className="text-xs tracking-[0.2em] uppercase text-primary mb-4 flex items-center gap-2">
                    <Palette className="w-4 h-4" /> Color Palette
                  </h3>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
                    {colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelections({...selections, color: c.name})}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          selections.color === c.name
                            ? "border-primary scale-110 shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                            : "border-transparent hover:scale-105"
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{selections.color}</p>
                </div>

                {/* Details */}
                <div>
                  <h3 className="text-xs tracking-[0.2em] uppercase text-primary mb-4 flex items-center gap-2">
                    <Wand2 className="w-4 h-4" /> Silhouette Details
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-primary/10 pb-2">
                      <span className="text-sm text-muted-foreground">Neckline</span>
                      <select className="bg-transparent border-none text-foreground text-sm text-right focus:ring-0 cursor-pointer">
                        <option>V-Neck</option>
                        <option>Sweetheart</option>
                        <option>Halter</option>
                        <option>High Neck</option>
                      </select>
                    </div>
                    <div className="flex justify-between items-center border-b border-primary/10 pb-2">
                      <span className="text-sm text-muted-foreground">Length</span>
                      <select className="bg-transparent border-none text-foreground text-sm text-right focus:ring-0 cursor-pointer">
                        <option>Floor Length</option>
                        <option>Midi</option>
                        <option>Mini</option>
                        <option>Asymmetric</option>
                      </select>
                    </div>
                    <div className="flex justify-between items-center border-b border-primary/10 pb-2">
                      <span className="text-sm text-muted-foreground">Embroidery</span>
                      <select className="bg-transparent border-none text-foreground text-sm text-right focus:ring-0 cursor-pointer">
                        <option>Gold Thread</option>
                        <option>Silver Beading</option>
                        <option>Crystal Applique</option>
                        <option>Minimalist</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-sm tracking-widest uppercase rounded-none shadow-[0_0_20px_rgba(212,175,55,0.2)]">
              <ShoppingBag className="w-4 h-4 mr-2" /> Add to Collection - $2,450
            </Button>
          </div>

          {/* Right Panel - 3D Preview Placeholder */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex-1 bg-secondary/20 border border-primary/20 relative overflow-hidden flex items-center justify-center">
              {/* Decorative grid */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
              
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <div className="bg-background/80 backdrop-blur-md px-3 py-1 text-[10px] tracking-widest uppercase border border-primary/30 text-primary flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Live Preview
                </div>
              </div>

              <div className="absolute top-4 right-4 z-10 flex gap-2">
                <Button variant="outline" size="icon" className="h-8 w-8 bg-background/50 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground">
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <motion.div
                  key={JSON.stringify(selections)}
                  initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1 }}
                  className="w-64 h-96 border border-primary/20 bg-black/50 shadow-[0_0_50px_rgba(212,175,55,0.1)] flex items-center justify-center relative"
                >
                  {/* Rotating placeholder visual */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-30 mix-blend-screen">
                    <motion.div 
                      animate={{ rotateY: 360 }}
                      transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                      className="w-48 h-80 border-x border-primary rounded-[100%]"
                    />
                    <motion.div 
                      animate={{ rotateY: -360 }}
                      transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                      className="absolute w-40 h-72 border-y border-primary/50 rounded-[100%]"
                    />
                  </div>
                  
                  <div className="text-center z-10 px-4">
                    <Wand2 className="w-8 h-8 text-primary mx-auto mb-4 opacity-50" />
                    <p className="text-primary text-xs tracking-widest uppercase mb-2">Generating Design</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{selections.color} • {selections.fabric}</p>
                  </div>
                </motion.div>
                
                <div className="mt-8 flex gap-4 text-[10px] uppercase tracking-widest text-muted-foreground">
                  <span>Front View</span>
                  <span className="text-primary border-b border-primary">Side View</span>
                  <span>Back View</span>
                  <span>Details</span>
                </div>
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="h-32 bg-card border border-border p-4 flex gap-4 overflow-x-auto custom-scrollbar">
              <div className="flex-none flex items-center justify-center px-4 border-r border-primary/10">
                <div className="text-center">
                  <SparklesIcon className="w-5 h-5 text-primary mx-auto mb-1" />
                  <span className="text-[10px] tracking-widest uppercase text-primary">AI Suggestions</span>
                </div>
              </div>
              
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex-none w-48 border border-primary/20 bg-secondary/30 p-2 flex gap-3 hover:border-primary/50 transition-colors cursor-pointer group">
                  <div className="w-16 h-full bg-black"></div>
                  <div className="py-1">
                    <p className="text-xs text-foreground group-hover:text-primary transition-colors">Style Variant {i}</p>
                    <p className="text-[10px] text-muted-foreground mt-1 tracking-wider uppercase">Match 9{i}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SparklesIcon(props: any) {
  return <Wand2 {...props} />;
}
