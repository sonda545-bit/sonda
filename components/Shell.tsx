"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/** 공통 레이아웃: 헤더 · 본문 · 푸터. reducedMotion="user" → OS의 동작 줄이기 설정을 따름 */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">SKIP TO CONTENT</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </MotionConfig>
  );
}
