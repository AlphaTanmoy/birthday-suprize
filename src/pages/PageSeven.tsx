"use client";

import { motion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import { reasons } from "@/data/reasons";

interface PageSevenProps {
  onNext: () => void;
}

export default function PageSeven({ onNext }: PageSevenProps) {
  return (
    <main className="main-container">
      <motion.section
        className="surprise-card reasons-page-card"
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="reasons-decoration reasons-decoration-left">
          <Heart size={28} fill="currentColor" />
        </div>

        <div className="reasons-decoration reasons-decoration-right">
          <Sparkles size={30} />
        </div>

        <header className="reasons-header">
          <p className="birthday-eyebrow">A LITTLE REMINDER FOR YOU</p>

          <h1 className="heading reasons-title">
            Reasons Why You're Special
          </h1>

          <p className="birthday-subtitle">
            Just a few of the countless reasons... ❤️
          </p>
        </header>

        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <motion.article
              key={reason.id}
              className="reason-card"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: index * 0.12,
              }}
              whileHover={{
                y: -6,
                rotate: index % 2 === 0 ? -1 : 1,
                scale: 1.025,
              }}
            >
              <span className="reason-number">
                {String(reason.id).padStart(2, "0")}
              </span>

              <span className="reason-emoji">{reason.emoji}</span>

              <h3 className="reason-title">{reason.title}</h3>

              <p className="reason-description">
                {reason.description}
              </p>

              <Heart
                className="reason-heart"
                size={16}
                fill="currentColor"
              />
            </motion.article>
          ))}
        </div>

        <p className="reasons-bottom-message">
          And trust me, the list could go on forever! 💕
        </p>

        <AnimatedButton onClick={onNext}>
          NEXT SURPRISE ❤️
        </AnimatedButton>
      </motion.section>
    </main>
  );
}