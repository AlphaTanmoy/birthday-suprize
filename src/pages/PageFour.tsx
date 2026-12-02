
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";

import AnimatedButton from "@/components/AnimatedButton";
import MediaDisplay from "@/components/MediaDisplay";
import { memories } from "@/data/memories";

interface PageFourProps {
  onNext: () => void;
}

export default function PageFour({ onNext }: PageFourProps) {
  const [currentMemory, setCurrentMemory] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;

    const timer = window.setTimeout(() => {
      if (currentMemory < memories.length - 1) {
        setCurrentMemory((previous) => previous + 1);
      } else {
        setFinished(true);
      }
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [currentMemory, finished]);

  const memory = memories[currentMemory];

  return (
    <main className="main-container">
      <motion.section
        className="surprise-card memory-page-card"
        initial={{ opacity: 0, y: 30, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <span className="decoration decoration-top-left">✿</span>
        <span className="decoration decoration-top-right">♡</span>

        <div className="card-content">
          <motion.div
            className="memory-heading"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="birthday-eyebrow">A LITTLE JOURNEY THROUGH TIME</p>

            <h1 className="heading">
              Our Time Together ❤️
            </h1>

            <p className="message-text">
              Some moments deserve to be remembered forever...
            </p>
          </motion.div>

          {!finished ? (
            <>
              <div className="memory-counter">
                MEMORY {currentMemory + 1} / {memories.length}
              </div>

              <div className="memory-progress">
                {memories.map((item, index) => (
                  <div
                    key={item.id}
                    className={`memory-progress-item ${
                      index <= currentMemory ? "active" : ""
                    }`}
                  />
                ))}
              </div>

              <div className="memory-stage">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={memory.id}
                    className="memory-slide"
                    initial={{
                      opacity: 0,
                      scale: 0.85,
                      rotate: -3,
                      y: 25,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      rotate: 0,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.9,
                      rotate: 3,
                      y: -20,
                    }}
                    transition={{ duration: 0.65 }}
                  >
                    <div className="memory-photo-frame">
                      <img
  src={memory.image}
  alt={memory.caption}
  className="memory-photo-image"
/>
                    </div>

                    <p className="memory-date">
                      {memory.date}
                    </p>

                    <p className="memory-caption">
                      {memory.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <motion.p
                className="memory-bottom-note"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart size={15} fill="currentColor" />
                Making memories, one moment at a time
                <Heart size={15} fill="currentColor" />
              </motion.p>
            </>
          ) : (
            <motion.div
              className="memory-finished"
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 160,
                damping: 15,
              }}
            >
              <Sparkles size={48} className="memory-finished-icon" />

              <h2 className="subheading">
                Beautiful Memories! 💖
              </h2>

              <p className="message-text">
                And these are just three of the countless moments
                worth keeping forever.
              </p>

              <AnimatedButton onClick={onNext}>
                NEXT ❤️
              </AnimatedButton>
            </motion.div>
          )}
        </div>
      </motion.section>
    </main>
  );
}
