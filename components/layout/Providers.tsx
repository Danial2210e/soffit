"use client";

import { MotionConfig } from "framer-motion";
import SmoothScroll from "./SmoothScroll";
import PageTransition from "./PageTransition";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.22, 0.8, 0.2, 1] }}>
      <SmoothScroll />
      {children}
      <PageTransition />
    </MotionConfig>
  );
}
