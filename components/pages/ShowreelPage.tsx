"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/content";
import VideoPlayer from "@/components/VideoPlayer";

export default function ShowreelPage() {
  const r = site.showreel;
  return (
    <section className="flex min-h-[100svh] flex-col bg-black px-5 pb-16 pt-28 md:px-10 md:pt-36">
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-[1440px] font-display text-[12px] font-medium uppercase tracking-[0.42em] text-paper"
      >
        Showreel
      </motion.h1>
      <div className="flex flex-1 items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.2 }}
          className="mx-auto mt-8 w-full max-w-[1440px] md:mt-10"
          style={{ maxWidth: "min(1440px, calc((100svh - 260px) * 16 / 9))" }}
        >
          <VideoPlayer src={r.src} poster={r.poster} title={r.title} />
          <div className="mt-5 flex items-baseline justify-between border-t border-line pt-4">
            <p className="font-display text-[14px] font-medium tracking-[0.14em] text-paper">{r.title}</p>
            {r.year && <p className="text-[11px] tracking-[0.24em] text-mute">{r.year}</p>}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
