import { motion } from "framer-motion";
import { Crown, Star, Diamond } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Membership() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-7xl text-foreground mb-4">LEGA Society</h1>
          <p className="text-muted-foreground tracking-widest uppercase text-sm max-w-2xl mx-auto">
            An exclusive circle for those who live everyday with glamour and authenticity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Silver Tier */}
          <div className="bg-card border border-border p-10 relative group hover:border-primary/30 transition-colors">
            <div className="text-center mb-8">
              <Star className="w-8 h-8 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-serif text-3xl text-foreground mb-2">Silver</h3>
              <p className="text-primary text-sm tracking-widest uppercase">Insider Access</p>
              <div className="mt-6 text-3xl font-light text-foreground">$500<span className="text-sm text-muted-foreground">/yr</span></div>
            </div>
            
            <ul className="space-y-4 mb-10 text-sm text-muted-foreground">
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Early access to new collections</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> 10% off AI Studio customizations</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Digital lookbook monthly</li>
              <li className="flex items-center gap-3 opacity-50"><span className="w-1.5 h-1.5 rounded-full bg-border" /> Personal stylist consultations</li>
              <li className="flex items-center gap-3 opacity-50"><span className="w-1.5 h-1.5 rounded-full bg-border" /> VIP event invitations</li>
            </ul>
            
            <Button variant="outline" className="w-full border-primary/50 text-foreground hover:bg-primary/10 hover:text-primary rounded-none tracking-widest uppercase text-xs h-12">
              Join Silver
            </Button>
          </div>

          {/* Gold Tier */}
          <div className="bg-secondary border border-primary p-10 relative transform md:-translate-y-4 shadow-[0_0_40px_rgba(212,175,55,0.15)]">
            <div className="absolute top-0 inset-x-0 h-1 bg-primary" />
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-[10px] tracking-widest uppercase font-bold">
              Most Popular
            </div>
            
            <div className="text-center mb-8 mt-4">
              <Crown className="w-10 h-10 text-primary mx-auto mb-4 drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
              <h3 className="font-serif text-4xl text-primary mb-2">Gold</h3>
              <p className="text-muted-foreground text-sm tracking-widest uppercase">Elite Experience</p>
              <div className="mt-6 text-4xl font-light text-foreground">$1,200<span className="text-sm text-muted-foreground">/yr</span></div>
            </div>
            
            <ul className="space-y-4 mb-10 text-sm text-foreground">
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Priority access to all drops</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> 20% off AI Studio customizations</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> 2 Personal stylist sessions/yr</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Priority shipping worldwide</li>
              <li className="flex items-center gap-3 opacity-50"><span className="w-1.5 h-1.5 rounded-full bg-border" /> Private showroom access</li>
            </ul>
            
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none tracking-widest uppercase text-xs h-14">
              Join Gold
            </Button>
          </div>

          {/* Platinum Tier */}
          <div className="bg-card border border-border p-10 relative group hover:border-primary/50 transition-colors">
            <div className="text-center mb-8">
              <Diamond className="w-8 h-8 text-primary/70 mx-auto mb-4" />
              <h3 className="font-serif text-3xl text-foreground mb-2">Platinum</h3>
              <p className="text-primary text-sm tracking-widest uppercase">Ultimate Luxury</p>
              <div className="mt-6 text-3xl font-light text-foreground">$3,500<span className="text-sm text-muted-foreground">/yr</span></div>
            </div>
            
            <ul className="space-y-4 mb-10 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Guaranteed availability</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> 1 Free custom piece per year</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Unlimited stylist access</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Private showroom access</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> VIP event invitations</li>
            </ul>
            
            <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-none tracking-widest uppercase text-xs h-12">
              Apply For Platinum
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
