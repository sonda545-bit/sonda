"use client";

import Link from "next/link";
import { getProjects } from "@/lib/content";
import { PageIntro, Reveal, SmartImage } from "@/components/ui";

export default function MattePaintPage() {
  const list = getProjects();
  return (
    <>
      <PageIntro title="Matte Paint" subtitle="Selected Film & Television Projects" />
      <section className="mx-auto max-w-site px-5 md:px-10" aria-label="Projects">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 md:grid-cols-3 md:gap-y-16 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-20">
          {list.map((p, i) => (
            <li key={p.id}>
              <Reveal delay={(i % 4) * 0.08}>
                <Link
                  href={`/matte-paint/${p.id}`}
                  className="group block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-paper"
                >
                  <SmartImage
                    src={p.poster}
                    alt={`${p.title} poster`}
                    className="aspect-[2/3]"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
                  />
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h2 className="truncate font-display text-[13px] font-medium tracking-[0.12em] text-paper">{p.title}</h2>
                    <span className="shrink-0 text-[11px] tracking-[0.18em] text-mute">{p.year}</span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
