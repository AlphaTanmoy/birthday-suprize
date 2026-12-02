
"use client";

import { motion } from "motion/react";

import AnimatedButton from "@/components/AnimatedButton";
import MediaDisplay from "@/components/MediaDisplay";

interface PageOneProps {
  onYes: () => void;
  onNo: () => void;
}

export default function PageOne({
  onYes,
  onNo,
}: PageOneProps) {
  return (
    <main className="main-container">
      <motion.section
        className="surprise-card page-one-card"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.65,
          ease: "easeOut",
        }}
      >
        <span className="decoration decoration-top-left">
          ✿
        </span>

        <span className="decoration decoration-top-right">
          ♡
        </span>

        <div className="card-content">

          <motion.p
            className="curved-heading"
            initial={{ opacity: 0, rotate: -5 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ delay: 0.2 }}
          >
            I have made something for you!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.35,
              type: "spring",
              stiffness: 150,
            }}
          >
            <MediaDisplay
              src="/assets/gifs/s1.gif"
              alt="A cute birthday surprise animation"
            />
          </motion.div>

          <motion.h1
            className="heading page-one-heading"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
          >
            Do you wanna see it?
          </motion.h1>

          <motion.div
            className="button-group"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >
            <AnimatedButton onClick={onYes}>
              YES ❤️
            </AnimatedButton>

            <AnimatedButton
              variant="secondary"
              onClick={onNo}
            >
              NO 🙈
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
