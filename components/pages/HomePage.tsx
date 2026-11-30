"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { asset, getFeaturedConcepts, getFeaturedProjects, getProjects, site } from "@/lib/content";
import { LineButton, Reveal, SectionHead, SmartImage } from "@/components/ui";
import VideoPlayer from "@/components/VideoPlayer";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-site px-5 pt-28 md:px-10 md:pt-44" aria-labelledby="sec-showreel">
        <SectionHead title="Showreel" action={<LineButton href="/showreel" variant="text">Open</LineButton>} />
        <Reveal>
          <VideoPlayer src={site.showreel.src} poster={site.showreel.poster} title={site.showreel.title} />
          <div className="mt-5 flex justify-between text-[11px] uppercase tracking-[0.28em] text-mute">
            <span>{site.showreel.title}</span>
            {site.showreel.year && <span>{site.showreel.year}</span>}
          </div>
        </Reveal>
      </section>
      <SelectedWorks />
      <ConceptPreview />
      <EtcPreview />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink" aria-label="Introduction">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0, scale: reduce ? 1 : 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.6, ease: EASE }}
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${asset(site.heroImage)})` }}
          role="img"
          aria-label="Featured matte painting"
        />
      </motion.div>
      {/* 최소한의 오버레이: 하단 텍스트 가독성용 */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.82)_0%,rgba(10,10,10,0.25)_38%,rgba(10,10,10,0.12)_70%,rgba(10,10,10,0.45)_100%)]" />

      <motion.div style={{ opacity: fade }} className="absolute inset-x-0 bottom-0 mx-auto max-w-site px-5 pb-24 md:px-10 md:pb-28">
        <h1 className="font-display text-[clamp(2.4rem,7.2vw,7.4rem)] font-semibold uppercase leading-[0.92] tracking-[-0.025em] text-paper">
          {site.heroTitle.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: reduce ? 0 : "105%", opacity: reduce ? 0 : 1 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.5 + i * 0.14, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 1.25 }}>
          <p className="mt-6 text-[13px] tracking-[0.2em] text-paper/75 md:text-[14px]">{site.heroSubtitle}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <LineButton href="/showreel" variant="solid">View Showreel</LineButton>
            <LineButton href="/matte-paint">Explore Works</LineButton>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-7 right-5 flex flex-col items-center gap-3 md:right-10"
        aria-hidden
      >
        <span className="text-[9px] tracking-[0.35em] text-paper/60 [writing-mode:vertical-rl]">SCROLL</span>
        <span className="relative h-12 w-px overflow-hidden bg-paper/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scrollline bg-paper" />
        </span>
      </motion.div>
    </section>
  );
}

function SelectedWorks() {
  const list = getFeaturedProjects().slice(0, 4);
  return (
    <section className="mx-auto max-w-site px-5 pt-32 md:px-10 md:pt-48" aria-label="Selected works">
      <SectionHead title="Matte Painting" />
      <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-x-8 md:gap-y-20">
        {list.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.12}>
            <Link href={`/matte-paint/${p.id}`} className="group block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-paper">
              <SmartImage
                src={p.cover}
                alt={`${p.title} — matte painting`}
                className="aspect-[2.39/1]"
                imgClassName="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.035]"
              />
              <div className="mt-4 border-t border-line pt-4">
                <h3 className="break-keep font-display text-[14px] font-medium tracking-[0.08em] text-paper">{p.title}</h3>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16 flex justify-center md:mt-24">
        <LineButton href="/matte-paint">View All Works</LineButton>
      </Reveal>
    </section>
  );
}

function ConceptPreview() {
  const list = getFeaturedConcepts();
  return (
    <section className="mx-auto max-w-site px-5 pt-32 md:px-10 md:pt-48" aria-label="Concept preview">
      <SectionHead title="Concept" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {list.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.08}>
            <Link href="/concept" className="group block" aria-label={`${c.title} — view concepts`}>
              <SmartImage src={c.thumb ?? c.image} alt={c.title} className="aspect-[3/4]" imgClassName="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04]" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-mute transition-colors group-hover:text-paper">{c.title}</p>
            </Link>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16 flex justify-center md:mt-24">
        <LineButton href="/concept">View All Concepts</LineButton>
      </Reveal>
    </section>
  );
}

function EtcPreview() {
  const list = getProjects("etc").slice(0, 4);
  if (!list.length) return null;
  return (
    <section className="mx-auto max-w-site px-5 pt-32 md:px-10 md:pt-48" aria-label="Etc preview">
      <SectionHead title="Etc" />
      <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-x-8 md:gap-y-20">
        {list.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.12}>
            <Link href={`/etc/${p.id}`} className="group block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-paper">
              <SmartImage
                src={p.cover}
                alt={`${p.title} thumbnail`}
                className="aspect-video"
                imgClassName="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.035]"
              />
              <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-line pt-4">
                <h3 className="break-keep font-display text-[14px] font-medium tracking-[0.08em] text-paper">{p.title}</h3>
                {p.category && <span className="shrink-0 text-[10px] uppercase tracking-[0.24em] text-mute">{p.category}</span>}
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16 flex justify-center md:mt-24">
        <LineButton href="/etc">View All Etc</LineButton>
      </Reveal>
    </section>
  );
}
