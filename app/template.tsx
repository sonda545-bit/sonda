"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** 페이지 전환 시 부드러운 페이드 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
