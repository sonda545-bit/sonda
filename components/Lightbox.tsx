"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BeforeAfterSlider, { type CompareMode } from "@/components/BeforeAfterSlider";
import type { ViewerItem } from "@/lib/types";
import { asset, pad } from "@/lib/content";

/**
 * 전체 화면 Lightbox — 매트페인팅 Before/After 뷰어와 콘셉트 갤러리 공용.
 * ESC 닫기 · ←/→ 이전/다음 · B / A / C 모드 전환 · F 전체화면 · 배경 스크롤 잠금 · 포커스 트랩
 */
export default function Lightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: {
  items: ViewerItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const open = index !== null && index >= 0 && index < items.length;
  return <AnimatePresence>{open && <Dialog items={items} index={index!} onClose={onClose} onIndexChange={onIndexChange} />}</AnimatePresence>;
}

function Dialog({
  items,
  index,
  onClose,
  onIndexChange,
}: {
  items: ViewerItem[];
  index: number;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const item = items[index];
  const hasBefore = Boolean(item.before);
  const [mode, setMode] = useState<CompareMode>("compare");
  const [isFs, setIsFs] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const many = items.length > 1;

  const go = useCallback(
    (d: number) => onIndexChange((index + d + items.length) % items.length),
    [index, items.length, onIndexChange],
  );

  useEffect(() => setMode("compare"), [index]);

  // 배경 스크롤 잠금 + 포커스 복귀
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const sw = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (sw > 0) html.style.paddingRight = `${sw}px`;
    closeRef.current?.focus();
    return () => {
      html.style.overflow = "";
      html.style.paddingRight = "";
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      prev?.focus?.();
    };
  }, []);

  // 이웃 이미지 미리 로드
  useEffect(() => {
    [items[(index + 1) % items.length], items[(index - 1 + items.length) % items.length]].forEach((it) => {
      if (!it) return;
      new Image().src = asset(it.after);
      if (it.before) new Image().src = asset(it.before);
    });
  }, [index, items]);

  useEffect(() => {
    const onFs = () => setIsFs(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const toggleFs = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else rootRef.current?.requestFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      const k = e.key.toLowerCase();
      if (e.key === "Escape") {
        if (document.fullscreenElement) return; // 브라우저가 전체화면을 먼저 해제
        onClose();
      } else if (e.key === "ArrowRight" && many) go(1);
      else if (e.key === "ArrowLeft" && many) go(-1);
      else if (hasBefore && k === "b") setMode("before");
      else if (hasBefore && k === "a") setMode("after");
      else if (hasBefore && k === "c") setMode("compare");
      else if (k === "f") toggleFs();
      else if (e.key === "Tab") {
        // 포커스 트랩
        const f = rootRef.current?.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])');
        if (!f || !f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, hasBefore, many, onClose, toggleFs]);

  const btn =
    "text-[10px] font-medium uppercase tracking-[0.26em] transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-paper";

  return (
    <motion.div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.label} — ${item.title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col bg-black text-paper"
    >
      {/* 상단 바 */}
      <div className="flex items-start justify-between gap-4 px-4 pb-3 pt-4 md:px-8 md:pt-6">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.3em] text-mute">
            {item.label}
            {many && (
              <span className="ml-3 text-paper/80">
                {pad(index + 1)} / {pad(items.length)}
              </span>
            )}
          </p>
          <p className="mt-1.5 truncate font-display text-[15px] font-medium tracking-[0.04em] md:text-[17px]">{item.title}</p>
        </div>
        <div className="flex shrink-0 items-center gap-5 md:gap-7">
          {hasBefore && (
            <div className="hidden items-center gap-5 sm:flex" role="group" aria-label="View mode">
              {(["before", "compare", "after"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  aria-pressed={mode === m}
                  className={`${btn} relative py-1 ${mode === m ? "text-paper" : "text-paper/45 hover:text-paper/80"}`}
                >
                  {m}
                  <span className={`absolute -bottom-0.5 left-0 h-px bg-paper transition-all duration-500 ${mode === m ? "w-full" : "w-0"}`} />
                </button>
              ))}
            </div>
          )}
          <button type="button" onClick={toggleFs} className={`${btn} hidden text-paper/60 hover:text-paper md:inline`} aria-label={isFs ? "Exit full screen" : "Full screen"}>
            {isFs ? "Exit Full" : "Full Screen"}
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="relative h-10 w-10 shrink-0 focus-visible:outline focus-visible:outline-1 focus-visible:outline-paper"
          >
            <span className="absolute left-2 right-2 top-1/2 h-px rotate-45 bg-paper" />
            <span className="absolute left-2 right-2 top-1/2 h-px -rotate-45 bg-paper" />
          </button>
        </div>
      </div>

      {/* 모바일 모드 전환 */}
      {hasBefore && (
        <div className="flex justify-center gap-6 pb-2 sm:hidden" role="group" aria-label="View mode">
          {(["before", "compare", "after"] as const).map((m) => (
            <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m} className={`${btn} ${mode === m ? "text-paper" : "text-paper/45"}`}>
              {m}
            </button>
          ))}
        </div>
      )}

      {/* 이미지 영역 */}
      <div className="relative flex min-h-0 flex-1 items-center px-2 md:px-20">
        {many && (
          <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${btn} absolute left-1 top-1/2 z-20 hidden h-16 w-12 -translate-y-1/2 items-center justify-center text-[22px] text-paper/50 hover:text-paper md:flex`}>
            ←
          </button>
        )}
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="h-full w-full py-2"
          >
            <BeforeAfterSlider before={item.before} after={item.after} alt={item.title} mode={hasBefore ? mode : "after"} />
          </motion.div>
        </AnimatePresence>
        {many && (
          <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${btn} absolute right-1 top-1/2 z-20 hidden h-16 w-12 -translate-y-1/2 items-center justify-center text-[22px] text-paper/50 hover:text-paper md:flex`}>
            →
          </button>
        )}
      </div>

      {/* 하단 */}
      <div className="flex items-end justify-between gap-4 px-4 pb-5 pt-3 md:px-8 md:pb-7">
        <p className="max-w-2xl text-[12px] leading-relaxed text-paper/60 md:text-[13px]">
          {item.description}
          {hasBefore && mode === "compare" && <span className="ml-2 hidden text-paper/35 lg:inline">Drag the handle or use ← → after focusing it.</span>}
        </p>
        {many && (
          <div className="flex shrink-0 gap-6 md:hidden">
            <button type="button" onClick={() => go(-1)} className={`${btn} text-paper/70`} aria-label="Previous image">
              ← Prev
            </button>
            <button type="button" onClick={() => go(1)} className={`${btn} text-paper/70`} aria-label="Next image">
              Next →
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
