"use client";

import { useMemo, useState } from "react";
import { getConcepts, pad } from "@/lib/content";
import type { ViewerItem } from "@/lib/types";
import { PageIntro, Reveal, SmartImage } from "@/components/ui";
import Lightbox from "@/components/Lightbox";

export default function ConceptPage() {
  const list = getConcepts();
  const [open, setOpen] = useState<number | null>(null);
  const items: ViewerItem[] = useMemo(
    () => list.map((c, i) => ({ id: c.id, label: c.category ? c.category.toUpperCase() : `CONCEPT ${pad(i + 1)}`, title: c.title, after: c.image, description: c.description })),
    [list],
  );

  return (
    <>
      <PageIntro title="Concept" subtitle="Concept Art & Visual Development" />
      <section className="mx-auto max-w-site px-5 md:px-10" aria-label="Concept gallery">
        {/* Masonry: CSS columns — 원본 비율 그대로 */}
        <ul className="columns-1 gap-5 md:columns-2 md:gap-6 xl:columns-3">
          {list.map((c, i) => (
            <li key={c.id} className="mb-5 break-inside-avoid md:mb-6">
              <Reveal delay={(i % 3) * 0.08}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block w-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-paper"
                  aria-label={`Open ${c.title}`}
                >
                  <SmartImage src={c.thumb ?? c.image} alt={c.title} className="w-full" imgClassName="block h-auto w-full transition-transform duration-[1600ms] ease-out group-hover:scale-[1.025]" />
                  <span className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-black/0 to-black/0 p-5 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="text-left">
                      <span className="block font-display text-[13px] font-medium tracking-[0.14em] text-paper">{c.title}</span>
                      {c.category && <span className="mt-1 block text-[10px] uppercase tracking-[0.26em] text-paper/60">{c.category}</span>}
                    </span>
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />
    </>
  );
}
