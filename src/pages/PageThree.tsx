
"use client";

import { motion } from "motion/react";

import AnimatedButton from "@/components/AnimatedButton";
import MediaDisplay from "@/components/MediaDisplay";

interface PageThreeProps {
  onYes: () => void;
  onNo: () => void;
}

export default function PageThree({
  onYes,
  onNo,
}: PageThreeProps) {
  return (
    <main className="main-container">
      <motion.section
        className="surprise-card page-three-card"
        initial={{ opacity: 0, scale: 0.9, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="decoration decoration-top-left">
          💗
        </span>

        <span className="decoration decoration-top-right">
          ✨
        </span>

        <div className="card-content">

          <motion.p
            className="curved-heading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Yay! You said YES!
          </motion.p>

          <MediaDisplay
            src="/assets/gifs/s10.gif"
            alt="A cute birthday surprise animation"
          />

          <motion.h1
            className="heading"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Are you really excited?
          </motion.h1>

          <p className="message-text">
            There's something special waiting for you!
          </p>

          <div className="button-group">

            <AnimatedButton onClick={onYes}>
              YES! 💖
            </AnimatedButton>

            <AnimatedButton
              variant="secondary"
              onClick={onNo}
            >
              NO 🙈
            </AnimatedButton>

          </div>

        </div>
      </motion.section>
    </main>
  );
}
