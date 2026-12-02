
"use client";

import { useState } from "react";
import { motion } from "motion/react";

import AnimatedButton from "@/components/AnimatedButton";
import MediaDisplay from "@/components/MediaDisplay";
import {
  errorContents,
  getRandomErrorContent,
} from "@/data/errorContent";

interface PageTwoProps {
  onTryAgain: () => void;
}

export default function PageTwo({
  onTryAgain,
}: PageTwoProps) {
  const [selectedIndex] = useState(() =>
    getRandomErrorContent()
  );

  const content = errorContents[selectedIndex];

  return (
    <main className="main-container">
      <motion.section
        className="surprise-card error-card"
        initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.55 }}
      >
        <span className="decoration decoration-top-left">
          ✿
        </span>

        <span className="decoration decoration-top-right">
          ♡
        </span>

        <div className="card-content">

          {/* Random error heading */}
          <motion.h1
            className="heading"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {content.message}
          </motion.h1>

          {/* Random GIF */}
          <motion.div
            className="error-gif-wrapper"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 150,
            }}
          >
            <MediaDisplay
              src={content.gif}
              alt={content.message}
              className="error-gif"
            />
          </motion.div>

          {/* Matching subtitle */}
          <p className="subheading">
            {content.subtitle}
          </p>

          <p className="message-text">
            I think you should try again! ❤️
          </p>

          {/* Try again button */}
          <motion.div
            className="button-group"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <AnimatedButton onClick={onTryAgain}>
              TRY AGAIN ❤️
            </AnimatedButton>
          </motion.div>

        </div>

        <span className="decoration decoration-bottom">
          ✨
        </span>
      </motion.section>
    </main>
  );
}
