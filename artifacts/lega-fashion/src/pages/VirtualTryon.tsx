import { motion } from "framer-motion";
import { UploadCloud, Maximize, User, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function VirtualTryon() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-6xl text-foreground mb-4"
          >
            Virtual Try-On
          </motion.h1>
          <p className="text-muted-foreground tracking-widest uppercase text-sm max-w-2xl mx-auto">
            Experience LEGA designs on your unique silhouette through advanced AI body mapping.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Upload / Process Area */}
          <div className="space-y-8">
            <div className="bg-card border border-primary/20 p-8 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="w-20 h-20 rounded-full bg-secondary border border-primary/30 mx-auto flex items-center justify-center mb-6">
                <UploadCloud className="w-8 h-8 text-primary" />
              </div>
              
              <h3 className="font-serif text-2xl text-foreground mb-2">Upload Photo</h3>
              <p className="text-muted-foreground text-sm mb-8">
                For best results, upload a full-body photo with contrasting background and form-fitting clothing.
              </p>
              
              <div className="flex gap-4 justify-center">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase text-xs rounded-none px-8">
                  Browse Files
                </Button>
                <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 tracking-widest uppercase text-xs rounded-none px-8">
                  Use Camera
                </Button>
              </div>
            </div>

            <div className="bg-card border border-border p-6 space-y-6">
              <h4 className="text-sm tracking-widest uppercase text-foreground border-b border-border pb-4 flex items-center gap-2">
                <Maximize className="w-4 h-4 text-primary" /> Body Mapping Status
              </h4>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Silhouette Detection</span>
                  <span className="text-primary flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Complete</span>
                </div>
                <div className="w-full bg-secondary h-1">
                  <div className="bg-primary h-full w-full"></div>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Measurements Extraction</span>
                  <span className="text-primary flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Complete</span>
                </div>
                <div className="w-full bg-secondary h-1">
                  <div className="bg-primary h-full w-full"></div>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Fabric Drape Physics</span>
                  <span className="text-primary flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Complete</span>
                </div>
                <div className="w-full bg-secondary h-1">
                  <div className="bg-primary h-full w-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Result Area */}
          <div className="bg-secondary/20 border border-primary/20 relative flex items-center justify-center min-h-[600px] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.1),transparent_70%)]" />
            
            <div className="absolute top-6 right-6">
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="bg-background/50 border-primary/30 text-primary text-xs uppercase tracking-widest">
                  Original
                </Button>
                <Button size="sm" className="bg-primary text-primary-foreground text-xs uppercase tracking-widest">
                  Try-On
                </Button>
              </div>
            </div>

            <div className="relative z-10 w-72 h-[500px] border border-primary/30 bg-black/40 flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.15)]">
              {/* Silhouette outline placeholder */}
              <div className="absolute inset-4 border border-primary/20 border-dashed opacity-50" />
              <User className="w-16 h-16 text-primary/30" />
              <div className="absolute bottom-4 left-0 right-0 text-center">
                <p className="text-primary text-xs tracking-widest uppercase">Digital Avatar Ready</p>
                <p className="text-[10px] text-muted-foreground mt-1 uppercase">Select an outfit below</p>
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-md border-t border-primary/20">
              <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-3 pl-2">Available to Try</p>
              <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex-none w-16 h-20 bg-secondary border border-border hover:border-primary/50 cursor-pointer transition-colors" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
