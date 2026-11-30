"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useState, type ReactNode, type ImgHTMLAttributes } from "react";
import { asset } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

/** 스크롤 시 부드럽게 나타나는 래퍼 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: reduce ? 0.3 : 1.1, delay: reduce ? 0 : delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Lazy loading + 로딩 페이드 + 실패 시 대체 UI */
export function SmartImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  eager,
  ...rest
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
} & Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "className">) {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");
  return (
    <div className={`relative overflow-hidden bg-ink-2 ${className}`}>
      {state !== "error" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset(src)}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setState("loaded")}
          onError={() => setState("error")}
          ref={(el) => {
            if (el && el.complete && el.naturalWidth > 0 && state === "loading") setState("loaded");
          }}
          className={`transition-opacity duration-[900ms] ease-out ${state === "loaded" ? "opacity-100" : "opacity-0"} ${imgClassName}`}
          {...rest}
        />
      ) : (
        <ImageFallback label={alt} />
      )}
      {state === "loading" && <div className="absolute inset-0 animate-pulse bg-ink-2" aria-hidden />}
    </div>
  );
}

export function ImageFallback({ label }: { label?: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-line bg-ink-2 text-center">
      <span className="text-[10px] tracking-[0.3em] text-mute">IMAGE UNAVAILABLE</span>
      {label && <span className="px-4 text-[11px] tracking-[0.15em] text-mute/70">{label}</span>}
    </div>
  );
}

/** "01 / SHOWREEL" 형식 섹션 제목 */
export function SectionHead({ index, title, action }: { index?: string; title: string; action?: ReactNode }) {
  return (
    <Reveal>
      <div className="mb-10 flex items-end justify-between gap-6 border-b border-line pb-5 md:mb-14">
        <h2 className="font-display text-[13px] font-medium tracking-[0.32em] text-paper">
          {index && <span className="text-mute">{index} / </span>}
          {title}
        </h2>
        {action}
      </div>
    </Reveal>
  );
}

/** 얇은 라인 버튼 / 텍스트 링크 */
export function LineButton({
  href,
  children,
  variant = "line",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "line" | "text" | "solid";
  external?: boolean;
}) {
  const base =
    "group inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] uppercase transition-colors duration-500 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-paper";
  const styles = {
    line: "border border-paper/40 px-6 py-3.5 text-paper hover:border-paper hover:bg-paper hover:text-ink",
    solid: "border border-paper bg-paper px-6 py-3.5 text-ink hover:bg-transparent hover:text-paper",
    text: "text-mute hover:text-paper",
  }[variant];
  const arrow = (
    <span aria-hidden className="inline-block transition-transform duration-500 group-hover:translate-x-1">
      →
    </span>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={`${base} ${styles}`}>
        {children}
        {arrow}
      </a>
    );
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
      {arrow}
    </Link>
  );
}

export function PageIntro({ title, subtitle }: { title: string; subtitle?: string }) {
  const reduce = useReducedMotion();
  return (
    <header className="mx-auto max-w-site px-5 pb-14 pt-36 md:px-10 md:pb-20 md:pt-48">
      <motion.h1
        initial={{ opacity: 0, y: reduce ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: EASE }}
        className="font-display text-[clamp(2.6rem,7vw,6.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.02em] text-paper"
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.25, ease: EASE }}
          className="mt-6 text-[12px] uppercase tracking-[0.32em] text-mute"
        >
          {subtitle}
        </motion.p>
      )}
    </header>
  );
}
