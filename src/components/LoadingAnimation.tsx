import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import mandala from "../assets/mandala.png";

const messages = [
  "Consulting the Garbhopanishad...",
  "Analyzing Vedic Astro-Cycles...",
  "Preparing your Personalized Sanskar Calendar...",
];

interface LoadingAnimationProps {
  onComplete: () => void;
}

const LoadingAnimation = ({ onComplete }: LoadingAnimationProps) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => {
        if (prev >= messages.length - 1) {
          clearInterval(interval);
          setTimeout(onComplete, 1500);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.section
      className="min-h-screen flex flex-col items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="relative w-32 h-32 mb-12"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <img src={mandala} alt="Loading" className="w-full h-full animate-pulse-glow" />
      </motion.div>

      <div className="h-8">
        <AnimatePresence mode="wait">
          <motion.p
            key={messageIndex}
            className="font-display text-lg md:text-xl text-muted-foreground italic text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {messages[messageIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 mt-8">
        {messages.map((_, i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full"
            animate={{
              backgroundColor: i <= messageIndex ? "hsl(30, 80%, 52%)" : "hsl(35, 30%, 85%)",
              scale: i === messageIndex ? 1.3 : 1,
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </motion.section>
  );
};

export default LoadingAnimation;
