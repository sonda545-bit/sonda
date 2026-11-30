"use client";

import Link from "next/link";
import { getProjects } from "@/lib/content";
import { PageIntro, Reveal, SmartImage } from "@/components/ui";

/** ETC — 광고 · 뮤직비디오 등. 가로 16:9 썸네일 그리드 */
export default function EtcPage() {
  const list = getProjects("etc");
  return (
    <>
      <PageIntro title="Etc" subtitle="Commercials, Music Videos & Other Works" />
      <section className="mx-auto max-w-site px-5 md:px-10" aria-label="Etc projects">
        {list.length === 0 ? (
          <p className="border-t border-line pt-8 text-[11px] uppercase tracking-[0.3em] text-mute">Coming soon</p>
        ) : (
          <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-x-8 md:gap-y-20 xl:grid-cols-3">
            {list.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={(i % 3) * 0.08}>
                  <Link
                    href={`/etc/${p.id}`}
                    className="group block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-paper"
                  >
                    <SmartImage
                      src={p.cover}
                      alt={`${p.title} thumbnail`}
                      className="aspect-video"
                      imgClassName="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
                    />
                    <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-line pt-4">
                      <h2 className="truncate font-display text-[13px] font-medium tracking-[0.12em] text-paper">{p.title}</h2>
                      {p.category && <span className="shrink-0 text-[10px] uppercase tracking-[0.24em] text-mute">{p.category}</span>}
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
