"use client";

import { motion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import MediaDisplay from "@/components/MediaDisplay";
import { birthdayMessage } from "@/data/messages";

interface PageFiveProps {
  onNext: () => void;
}

export default function PageFive({ onNext }: PageFiveProps) {
  return (
    <main className="main-container">
      <motion.section
        className="surprise-card birthday-card"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="birthday-decor birthday-decor-one">
          <Heart size={25} fill="currentColor" />
        </div>

        <div className="birthday-decor birthday-decor-two">
          <Sparkles size={28} />
        </div>

        <div className="birthday-content">
          <p className="birthday-eyebrow">
            A SPECIAL DAY FOR SOMEONE SPECIAL
          </p>

          <h1 className="heading birthday-title">
            {birthdayMessage.title}
          </h1>

          <p className="birthday-subtitle">
            {birthdayMessage.subtitle}
          </p>

          <div className="birthday-photo-frame">
            <div className="birthday-photo-inner">
              <MediaDisplay
                src="/assets/single/sing3.jpeg"
                placeholder="🎂"
                alt="Birthday memory"
                className="birthday-photo"
              />
            </div>
            <span className="photo-caption">A beautiful memory ♡</span>
          </div>

          <div className="birthday-message">
            {birthdayMessage.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                className="message-text birthday-paragraph"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.2 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <p className="birthday-closing">
            {birthdayMessage.closing} ❤️
          </p>

          <AnimatedButton onClick={onNext}>
            NEXT ❤️
          </AnimatedButton>

          <p className="birthday-footer">
            MADE WITH LOVE, JUST FOR YOU
          </p>
        </div>
      </motion.section>
    </main>
  );
}