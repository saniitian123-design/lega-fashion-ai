import { MessageCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingAI() {
  return (
    <motion.a
      href="https://wa.me/918420446661?text=Hello%20LEGA%2C%20I%20would%20like%20styling%20assistance."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with LEGA on WhatsApp"
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-primary/60 bg-background text-primary shadow-[0_0_24px_rgba(212,175,55,0.25)] transition-colors hover:bg-primary hover:text-primary-foreground"
    >
      <MessageCircle className="relative z-10 h-6 w-6" />
      <Sparkles className="absolute -right-1 -top-1 h-4 w-4 text-primary" />
    </motion.a>
  );
}
