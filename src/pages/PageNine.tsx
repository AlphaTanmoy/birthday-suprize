"use client";

import { motion } from "motion/react";
import { Heart, Sparkles, Gift } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";

interface PageNineProps {
  onRestart: () => void;
}

export default function PageNine({ onRestart }: PageNineProps) {
  return (
    <main className="main-container">
      <motion.section
        className="surprise-card finale-card"
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <motion.div
          className="finale-floating-heart heart-one"
          animate={{ y: [0, -12, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Heart fill="currentColor" size={28} />
        </motion.div>

        <motion.div
          className="finale-floating-heart heart-two"
          animate={{ y: [0, 12, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <Heart fill="currentColor" size={22} />
        </motion.div>

        <motion.div
          className="finale-gift-icon"
          animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Gift size={85} strokeWidth={1.4} />
        </motion.div>

        <Sparkles className="finale-sparkle" size={30} />

        <p className="birthday-eyebrow">
          ONE LAST THING...
        </p>

        <h1 className="heading finale-title">
          Happy Birthday! ❤️
        </h1>

        <p className="finale-subtitle">
          This little website was made with lots of love, just for you.
        </p>

        <div className="finale-message-box">
          <p>
            I hope this little journey made you smile, because seeing you
            happy is one of the sweetest things.
          </p>

          <p>
            May your life always be filled with love, laughter,
            adventures, and countless beautiful memories.
          </p>

          <p className="finale-special-message">
            Never stop being the wonderful person you are. ❤️
          </p>
        </div>

        <motion.p
          className="finale-love-note"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Made with ❤️, just for you.
        </motion.p>

        <AnimatedButton onClick={onRestart}>
          EXPERIENCE AGAIN ↻
        </AnimatedButton>

        <p className="finale-footer">
          THE END... OR MAYBE JUST THE BEGINNING ♡
        </p>
      </motion.section>
    </main>
  );
}