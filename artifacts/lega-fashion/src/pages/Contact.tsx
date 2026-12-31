import { Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Contact() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("subject") || "LEGA website enquiry");
    const body = [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "",
      "Message:",
      data.get("message"),
    ].join("\n");
    window.location.href = "mailto:care@legafashion.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  };

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-5 sm:px-8">
        <header className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-xs tracking-[0.3em] uppercase text-primary">We are here to help</p>
          <h1 className="mb-5 font-serif text-5xl text-foreground sm:text-6xl">Contact LEGA</h1>
          <p className="text-sm leading-7 text-muted-foreground sm:text-base">For product enquiries, styling assistance, bridal consultations and customer support.</p>
        </header>

        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <section className="space-y-8">
            <div className="border border-primary/20 bg-card p-7 sm:p-9">
              <h2 className="mb-6 font-serif text-2xl text-foreground">Visit or contact us</h2>
              <address className="mb-7 not-italic text-sm leading-7 text-muted-foreground">
                LEGA Fashion Studio<br />B-220, CR Park<br />New Delhi - 110019<br />India
              </address>
              <div className="space-y-4 border-t border-border pt-6 text-sm">
                <a className="flex items-center justify-between gap-4 text-foreground hover:text-primary" href="tel:+918420446661"><span className="text-muted-foreground">Phone</span><span>+91 84204 46661</span></a>
                <a className="flex items-center justify-between gap-4 text-foreground hover:text-primary" href="mailto:care@legafashion.com"><span className="text-muted-foreground">Email</span><span>care@legafashion.com</span></a>
              </div>
            </div>
            <a href="https://wa.me/918420446661?text=Hello%20LEGA%2C%20I%20would%20like%20to%20book%20a%20personal%20consultation." target="_blank" rel="noopener noreferrer">
              <span className="flex h-13 w-full items-center justify-center rounded-none bg-primary text-xs tracking-widest uppercase text-primary-foreground"><MessageCircle className="mr-2 h-4 w-4" /> WhatsApp LEGA</span>
            </a>
            <p className="text-xs leading-6 text-muted-foreground">Our team will confirm availability, pricing and consultation details directly. No order is placed by sending an enquiry.</p>
          </section>

          <section className="border border-border bg-card p-7 sm:p-10">
            <h2 className="mb-7 text-center font-serif text-2xl text-foreground">Send an enquiry</h2>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label htmlFor="lega-name" className="text-[10px] tracking-widest uppercase text-muted-foreground">Your name</label>
                <Input id="lega-name" name="name" required autoComplete="name" placeholder="Full name" className="h-12 rounded-none border-primary/20 bg-secondary/30" />
              </div>
              <div className="space-y-2">
                <label htmlFor="lega-email" className="text-[10px] tracking-widest uppercase text-muted-foreground">Email address</label>
                <Input id="lega-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="h-12 rounded-none border-primary/20 bg-secondary/30" />
              </div>
              <div className="space-y-2">
                <label htmlFor="lega-subject" className="text-[10px] tracking-widest uppercase text-muted-foreground">Enquiry type</label>
                <select id="lega-subject" name="subject" className="h-12 w-full rounded-none border border-primary/20 bg-secondary/30 px-3 text-sm text-foreground">
                  <option>Product availability and pricing</option>
                  <option>Order support</option>
                  <option>Bridal consultation</option>
                  <option>Custom design enquiry</option>
                  <option>General enquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="lega-message" className="text-[10px] tracking-widest uppercase text-muted-foreground">Message</label>
                <textarea id="lega-message" name="message" required rows={5} placeholder="Tell us how we can help..." className="w-full resize-y rounded-none border border-primary/20 bg-secondary/30 px-3 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40" />
              </div>
              <Button type="submit" className="h-14 w-full rounded-none bg-primary text-primary-foreground tracking-widest uppercase"><Send className="mr-2 h-4 w-4" /> Prepare email enquiry</Button>
              <p className="text-center text-[11px] leading-5 text-muted-foreground">This opens your email app with the enquiry filled in. You can review it before sending.</p>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
