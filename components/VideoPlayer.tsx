"use client";

import { useRef, useState } from "react";
import { asset, parseVideo } from "@/lib/content";

/**
 * 16:9 영상 플레이어 — MP4 / YouTube / Vimeo 지원.
 * 재생 버튼을 누르기 전에는 아무것도 로드·재생되지 않습니다.
 * MP4는 브라우저 기본 컨트롤(재생/일시정지/음량/전체화면)을 사용합니다.
 */
export default function VideoPlayer({ src, poster, title }: { src: string; poster?: string; title: string }) {
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const v = parseVideo(src);
  // YouTube 는 poster 가 없으면 고화질 썸네일 → 없으면 기본 썸네일
  const [ytThumb, setYtThumb] = useState("maxresdefault");
  const cover = poster ? asset(poster) : v.kind === "youtube" ? `https://i.ytimg.com/vi/${v.id}/${ytThumb}.jpg` : "";

  const start = () => {
    setStarted(true);
    if (v.kind === "file") requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-black">
      {v.kind === "file" && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full"
          src={asset(src)}
          poster={poster ? asset(poster) : undefined}
          controls={started}
          playsInline
          preload="metadata"
          onError={() => setError(true)}
          aria-label={title}
        />
      )}

      {started && v.kind === "youtube" && (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
        />
      )}
      {started && v.kind === "vimeo" && (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://player.vimeo.com/video/${v.id}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      )}

      {!started && (
        <button
          type="button"
          onClick={start}
          className="group absolute inset-0 flex items-center justify-center focus-visible:outline-none"
          aria-label={`Play ${title}`}
        >
          {v.kind !== "file" && cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cover}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              onLoad={(e) => {
                // maxresdefault 가 없을 때 YouTube 는 120px 회색 이미지를 돌려줌
                if (!poster && ytThumb === "maxresdefault" && e.currentTarget.naturalWidth < 200) setYtThumb("hqdefault");
              }}
              onError={() => !poster && setYtThumb("hqdefault")}
            />
          )}
          <span className="absolute inset-0 bg-black/30 transition-colors duration-700 group-hover:bg-black/15" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full border border-paper/70 backdrop-blur-[2px] transition-all duration-700 group-hover:scale-105 group-hover:border-paper group-focus-visible:outline group-focus-visible:outline-1 group-focus-visible:outline-offset-4 group-focus-visible:outline-paper md:h-24 md:w-24">
            <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden className="ml-1 fill-paper">
              <path d="M0 0L18 10L0 20Z" />
            </svg>
          </span>
          <span className="absolute bottom-5 left-5 text-[10px] uppercase tracking-[0.3em] text-paper/80 md:bottom-7 md:left-7">Play Reel</span>
        </button>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-ink-2 text-[11px] uppercase tracking-[0.3em] text-mute">
          Video unavailable — check the file path in data/site.ts
        </div>
      )}
    </div>
  );
}
