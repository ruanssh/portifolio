import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { appleEase } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Fades and lifts content once as it enters the viewport — nothing more. */
export function Reveal({ children, className, delay = 0, y = 32 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.1, delay, ease: appleEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
