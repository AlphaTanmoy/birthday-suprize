
"use client";

import { motion } from "motion/react";

export default function Home() {
  return (
    <main className="main-container">
      <motion.section
        className="surprise-card"
        initial={{ opacity: 0, scale: 0.94, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <span className="decoration decoration-top-left">
          ✿
        </span>

        <span className="decoration decoration-top-right">
          ♡
        </span>

        <div className="card-content">
          <motion.h1
            className="heading"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Something Special For You!
          </motion.h1>

          <motion.div
            className="media-container"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <div className="media-placeholder">
              🎁
            </div>
          </motion.div>

          <motion.p
            className="subheading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            I have made something for you!
          </motion.p>

          <p className="message-text">
            Do you wanna see it?
          </p>

          <div className="button-group">
            <button className="primary-button">
              YES ❤️
            </button>

            <button className="secondary-button">
              NO 🙈
            </button>
          </div>
        </div>

        <span className="decoration decoration-bottom">
          ✨
        </span>
      </motion.section>
    </main>
  );
}
