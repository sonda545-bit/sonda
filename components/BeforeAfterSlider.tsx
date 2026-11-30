"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { asset } from "@/lib/content";
import { ImageFallback } from "@/components/ui";

export type CompareMode = "compare" | "before" | "after";

/**
 * Before & After 비교 슬라이더.
 * - 두 이미지는 같은 프레임 안에 정확히 겹쳐 있고, BEFORE 레이어만 clip-path 로 잘립니다.
 *   → 슬라이더를 움직여도 이미지 자체는 움직이거나 늘어나지 않습니다.
 * - 프레임 크기는 AFTER 원본 비율로 계산되어 사용 가능한 영역 안에 맞춰집니다.
 * - 마우스 드래그 · 터치 · 키보드(←/→, Shift+←/→, Home/End) 지원.
 */
export default function BeforeAfterSlider({
  before,
  after,
  alt,
  mode = "compare",
}: {
  before?: string;
  after: string;
  alt: string;
  mode?: CompareMode;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState<number | null>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [failed, setFailed] = useState(false);
  const hasBefore = Boolean(before);

  // 원본 비율 측정
  useEffect(() => {
    setRatio(null);
    setFailed(false);
    setPos(50);
    const img = new Image();
    img.onload = () => setRatio(img.naturalWidth / img.naturalHeight);
    img.onerror = () => {
      setFailed(true);
      setRatio(16 / 9);
    };
    img.src = asset(after);
    if (before) new Image().src = asset(before);
  }, [after, before]);

  // 사용 가능한 영역 안에 비율을 유지하며 맞추기
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !ratio) return;
    const fit = () => {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const w = Math.min(W, H * ratio);
      setBox({ w: Math.floor(w), h: Math.floor(w / ratio) });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ratio]);

  const setFromClientX = useCallback((clientX: number) => {
    const r = frameRef.current?.getBoundingClientRect();
    if (!r) return;
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (!hasBefore || mode !== "compare") return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(true);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => dragging && setFromClientX(e.clientX);
  const endDrag = () => setDragging(false);

  const onKey = (e: ReactKeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    let handled = true;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") setPos((p) => Math.max(0, p - step));
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") setPos((p) => Math.min(100, p + step));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else handled = false;
    if (handled) {
      e.preventDefault();
      e.stopPropagation(); // 라이트박스의 이전/다음 이동과 겹치지 않도록
    }
  };

  const clipRight = mode === "before" ? 0 : mode === "after" ? 100 : 100 - pos;

  // 세로로 아주 긴 이미지(엔딩 크레딧 등): 화면 너비에 맞춰 세로 스크롤로 보기
  if (!hasBefore && ratio && ratio < 0.45 && !failed) {
    return (
      <div ref={stageRef} className="h-full w-full overflow-y-auto overscroll-contain" tabIndex={0} aria-label={`${alt} — scroll to view`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(after)} alt={alt} className="mx-auto block h-auto w-full max-w-[900px]" />
      </div>
    );
  }
  const showHandle = hasBefore && mode === "compare";

  return (
    <div ref={stageRef} className="relative flex h-full w-full items-center justify-center">
      {box && (
        <div
          ref={frameRef}
          className={`relative select-none overflow-hidden bg-black ${showHandle ? "cursor-ew-resize" : ""}`}
          style={{ width: box.w, height: box.h, touchAction: showHandle ? "none" : "auto" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {failed ? (
            <ImageFallback label={alt} />
          ) : (
            <>
              {/* AFTER (아래층, 항상 전체 표시) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(after)} alt={`${alt} — after`} draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-contain" />

              {/* BEFORE (위층, 왼쪽 영역만 보이도록 잘림) */}
              {hasBefore && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={asset(before)}
                  alt={`${alt} — before`}
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                  style={{
                    clipPath: `inset(0 ${clipRight}% 0 0)`,
                    transition: dragging ? "none" : "clip-path 0.55s cubic-bezier(0.22,1,0.36,1)",
                  }}
                />
              )}

              {/* 라벨 */}
              {hasBefore && (
                <>
                  <span
                    className="pointer-events-none absolute left-3 top-3 bg-black/45 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.28em] text-paper backdrop-blur-sm transition-opacity duration-300 md:left-5 md:top-5"
                    style={{ opacity: clipRight >= 92 ? 0 : 1 }}
                  >
                    BEFORE
                  </span>
                  <span
                    className="pointer-events-none absolute right-3 top-3 bg-black/45 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.28em] text-paper backdrop-blur-sm transition-opacity duration-300 md:right-5 md:top-5"
                    style={{ opacity: clipRight <= 8 ? 0 : 1 }}
                  >
                    AFTER
                  </span>
                </>
              )}

              {/* 슬라이더 핸들 */}
              {showHandle && (
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Before and after comparison"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(pos)}
                  aria-valuetext={`${Math.round(pos)}% before`}
                  onKeyDown={onKey}
                  className="group absolute inset-y-0 z-10 -ml-6 flex w-12 cursor-ew-resize justify-center focus:outline-none"
                  style={{ left: `${pos}%`, transition: dragging ? "none" : "left 0.2s ease-out" }}
                >
                  <span className="h-full w-px bg-paper/90 shadow-[0_0_0_0.5px_rgba(0,0,0,0.35)]" />
                  <span className="absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-paper/90 bg-black/35 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 group-focus-visible:outline group-focus-visible:outline-1 group-focus-visible:outline-offset-4 group-focus-visible:outline-paper">
                    <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden className="fill-paper">
                      <path d="M0 5L5 0V10Z" />
                      <path d="M18 5L13 0V10Z" />
                    </svg>
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
