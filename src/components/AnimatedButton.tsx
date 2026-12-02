
"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface AnimatedButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
}

export default function AnimatedButton({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  className = "",
  type = "button",
}: AnimatedButtonProps) {
  const buttonClass =
    variant === "primary"
      ? "primary-button"
      : "secondary-button";

  return (
    <motion.button
      type={type}
      className={`${buttonClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={
        disabled ? undefined : { y: -4, scale: 1.04 }
      }
      whileTap={
        disabled ? undefined : { scale: 0.94 }
      }
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 15,
      }}
    >
      {children}
    </motion.button>
  );
}
