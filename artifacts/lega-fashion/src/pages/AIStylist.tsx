import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";

export default function AIStylist() {
  const [messages, setMessages] = useState([
    { role: "ai", content: "Welcome to LEGA Fashion. I'm your dedicated AI Stylist. I can help you find the perfect outfit, suggest accessories, or design a custom piece in our Studio. What is the occasion you're dressing for today?" }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickSuggestions = [
    "Style me for a wedding",
    "Find my perfect bag",
    "Office look",
    "Evening glow"
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { role: "user", content: text }]);
    setInput("");
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "ai", 
        content: "I've analyzed our latest collections. Based on your vibe, I recommend a tailored Midnight Satin piece paired with subtle gold accessories. Would you like to see some specific items from our High Luxury tier?" 
      }]);
    }, 1500);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 flex flex-col items-center">
      <div className="w-full max-w-4xl px-4 h-[calc(100vh-150px)] flex flex-col">
        
        <div className="text-center mb-6 pt-8">
          <Sparkles className="w-8 h-8 text-primary mx-auto mb-2" />
          <h1 className="font-serif text-3xl md:text-4xl text-foreground">LEGA AI Stylist</h1>
          <p className="text-muted-foreground tracking-widest uppercase text-[10px] mt-2">Intelligent Fashion Curation</p>
        </div>

        <div className="flex-1 bg-card border border-primary/20 rounded-xl overflow-hidden flex flex-col shadow-[0_0_40px_rgba(212,175,55,0.05)]">
          <ScrollArea className="flex-1 p-6" ref={scrollRef}>
            <div className="space-y-6">
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i} 
                  className={`flex gap-4 max-w-[80%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
                    msg.role === "user" ? "bg-secondary border-primary/30" : "bg-primary/10 border-primary"
                  }`}>
                    {msg.role === "user" ? <UserIcon className="w-5 h-5 text-muted-foreground" /> : <Sparkles className="w-5 h-5 text-primary" />}
                  </div>
                  
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user" 
                      ? "bg-primary text-primary-foreground rounded-tr-sm" 
                      : "bg-secondary/50 border border-primary/10 text-foreground rounded-tl-sm"
                  }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 bg-background/50 border-t border-primary/10 backdrop-blur-md">
            <div className="flex flex-wrap gap-2 mb-4">
              {quickSuggestions.map(suggestion => (
                <button
                  key={suggestion}
                  onClick={() => handleSend(suggestion)}
                  className="px-4 py-2 bg-secondary border border-primary/20 rounded-full text-xs text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); handleSend(input); }} className="flex gap-2">
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your desired look, occasion, or vibe..." 
                className="flex-1 bg-secondary/30 border-primary/30 focus-visible:ring-primary/50 h-14 rounded-xl"
              />
              <Button type="submit" size="icon" className="h-14 w-14 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl shrink-0">
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
