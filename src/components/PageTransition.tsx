
"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
  pageKey: string;
}

export default function PageTransition({
  children,
  pageKey,
}: PageTransitionProps) {
  return (
    <motion.div
      key={pageKey}
      initial={{
        opacity: 0,
        y: 25,
        scale: 0.97,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: -20,
        scale: 0.97,
      }}
      transition={{
        duration: 0.45,
        ease: "easeInOut",
      }}
      style={{ width: "100%" }}
    >
      {children}
    </motion.div>
  );
}
