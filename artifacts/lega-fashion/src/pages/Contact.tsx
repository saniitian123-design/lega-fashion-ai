import { Link } from "wouter";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-7xl text-foreground mb-4">Contact LEGA</h1>
          <p className="text-muted-foreground tracking-widest uppercase text-sm max-w-2xl mx-auto">
            Reach out for bespoke inquiries, private consultations, and support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h3 className="font-serif text-2xl text-foreground mb-6">Our Sanctuary</h3>
              <div className="p-8 border border-primary/20 bg-card/50 relative overflow-hidden group">
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <p className="text-muted-foreground leading-relaxed mb-4 relative z-10">
                  LEGA Fashion Studio<br />
                  B-220, CR Park<br />
                  New Delhi - 110019<br />
                  India
                </p>
                <div className="space-y-2 text-sm text-foreground relative z-10">
                  <p className="flex justify-between border-b border-border pb-2">
                    <span className="text-muted-foreground">Phone</span>
                    <span>+91 8420446661, 8240054247</span>
                  </p>
                  <p className="flex justify-between border-b border-border pb-2">
                    <span className="text-muted-foreground">Email</span>
                    <span className="text-primary hover:underline cursor-pointer">Care@legafashion.com</span>
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-foreground mb-6">Private Consultation</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Book a personalized session with our expert stylists and AI fashion architects. Experience the creation of your custom piece from concept to reality.
              </p>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase text-xs rounded-none h-12">
                Book Appointment
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border p-8 md:p-10 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full pointer-events-none" />
            
            <h3 className="font-serif text-2xl text-foreground mb-8 text-center">Send an Inquiry</h3>
            
            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest uppercase text-muted-foreground ml-1">First Name</label>
                  <Input className="bg-secondary/30 border-primary/20 focus-visible:ring-primary/50 h-12 rounded-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest uppercase text-muted-foreground ml-1">Last Name</label>
                  <Input className="bg-secondary/30 border-primary/20 focus-visible:ring-primary/50 h-12 rounded-none" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase text-muted-foreground ml-1">Email Address</label>
                <Input type="email" className="bg-secondary/30 border-primary/20 focus-visible:ring-primary/50 h-12 rounded-none" />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase text-muted-foreground ml-1">Subject</label>
                <select className="flex h-12 w-full rounded-none border border-primary/20 bg-secondary/30 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:cursor-not-allowed disabled:opacity-50 text-foreground">
                  <option className="bg-background">Custom Design Inquiry</option>
                  <option className="bg-background">Order Status</option>
                  <option className="bg-background">Bridal Consultation</option>
                  <option className="bg-background">General Support</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase text-muted-foreground ml-1">Message</label>
                <textarea 
                  className="flex min-h-[120px] w-full rounded-none border border-primary/20 bg-secondary/30 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:cursor-not-allowed disabled:opacity-50 text-foreground resize-none"
                  placeholder="How can we assist you?"
                ></textarea>
              </div>

              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 tracking-widest uppercase text-xs rounded-none mt-4">
                <Send className="w-4 h-4 mr-2" /> Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
