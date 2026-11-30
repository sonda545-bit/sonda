"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { getAdjacentProjects, getProject, pad, sectionInfo, type Section } from "@/lib/content";
import type { ViewerItem } from "@/lib/types";
import { LineButton, Reveal, SmartImage } from "@/components/ui";
import Lightbox from "@/components/Lightbox";
import VideoPlayer from "@/components/VideoPlayer";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectDetailPage({ id, section = "matte" }: { id: string; section?: Section }) {
  const project = getProject(id, section);
  const back = sectionInfo[section];
  const [open, setOpen] = useState<number | null>(null);

  const items: ViewerItem[] = useMemo(
    () =>
      (project?.shots ?? []).map((s, i) => ({
        id: s.id,
        label: `SHOT ${pad(i + 1)}`,
        title: s.title,
        before: s.before || undefined,
        after: s.after,
        description: s.description,
      })),
    [project],
  );

  if (!project) {
    return (
      <section className="mx-auto max-w-site px-5 pb-20 pt-48 md:px-10">
        <p className="text-[11px] uppercase tracking-[0.3em] text-mute">Project not found</p>
        <div className="mt-8">
          <LineButton href={back.path}>Back to {back.label}</LineButton>
        </div>
      </section>
    );
  }

  const { prev, next } = getAdjacentProjects(project.id, section);
  const many = prev.id !== project.id;
  const thumb = (p: typeof prev) => (section === "etc" ? p.cover : p.poster || p.cover);
  const thumbCls = section === "etc" ? "aspect-video w-24" : "aspect-[2/3] w-16";
  const meta = [
    { k: "Type", v: project.category ?? "" },
    { k: "Year", v: project.year },
    { k: "Role", v: project.role },
    { k: "Scope", v: project.scope.join(", ") },
    { k: "Software", v: project.software.join(", ") },
    ...(project.credits ?? []).map((c) => ({ k: c.label, v: c.value })),
  ].filter((m) => m.v && m.v.trim() !== "");

  return (
    <>
      {/* PROJECT HEADER */}
      <header className="mx-auto max-w-site px-5 pt-28 md:px-10 md:pt-40">
        <Link href={back.path} className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-mute transition-colors hover:text-paper">
          <span aria-hidden className="transition-transform duration-500 group-hover:-translate-x-1">←</span> Back to {back.label}
        </Link>
        <div className="mt-10 grid gap-12 border-b border-line pb-14 md:mt-14 md:grid-cols-12 md:pb-20">
          <div className="md:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: EASE }}
              className="break-keep font-display text-[clamp(2.2rem,5.5vw,5.25rem)] font-semibold uppercase leading-[1.05] tracking-[-0.02em] text-paper"
            >
              {project.title}
            </motion.h1>
            {project.description && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.3 }} className="mt-7 max-w-xl text-[14px] leading-relaxed text-paper/65">
                {project.description}
              </motion.p>
            )}
          </div>
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="grid grid-cols-2 gap-x-6 gap-y-6 self-end md:col-span-5 md:grid-cols-1 md:gap-y-0"
          >
            {meta.map((m) => (
              <div key={m.k} className="md:grid md:grid-cols-[110px_1fr] md:gap-4 md:border-t md:border-line md:py-3.5">
                <dt className="text-[10px] uppercase tracking-[0.28em] text-mute">{m.k}</dt>
                <dd className="mt-1.5 text-[13px] text-paper/90 md:mt-0">{m.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </header>

      {/* 영상 (Etc 등 video 가 있을 때만) */}
      {project.video && (
        <section className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-24" aria-label={`${project.title} video`}>
          <Reveal>
            <VideoPlayer src={project.video} title={project.title} />
          </Reveal>
        </section>
      )}

      {/* PROJECT GALLERY */}
      <section className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-24" aria-label={`${project.title} shots`}>
        <ol className="space-y-20 md:space-y-32">
          {project.shots.map((s, i) => (
            <li key={s.id}>
              <Reveal>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block w-full text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-paper"
                  aria-label={`Open SHOT ${pad(i + 1)} — ${s.title}${s.before ? " (before & after)" : ""}`}
                >
                  <SmartImage src={s.after} alt={`SHOT ${pad(i + 1)} — ${s.title}`} className="w-full" imgClassName="block h-auto w-full" />
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-700 group-hover:bg-black/35 group-focus-visible:bg-black/35">
                    <span className="translate-y-2 border border-paper/80 px-5 py-3 text-[10px] font-medium tracking-[0.34em] text-paper opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      {s.before ? "VIEW BREAKDOWN" : "VIEW FULL"}
                    </span>
                  </span>
                </button>
                <div className="mt-5 grid gap-2 md:grid-cols-12 md:gap-6">
                  <p className="text-[11px] font-medium tracking-[0.3em] text-paper md:col-span-3">
                    SHOT {pad(i + 1)}
                    {s.before && <span className="ml-3 text-mute">B/A</span>}
                  </p>
                  <div className="md:col-span-9">
                    <p className="font-display text-[14px] tracking-[0.04em] text-paper/90">{s.title}</p>
                    {s.description && <p className="mt-1.5 text-[13px] leading-relaxed text-mute">{s.description}</p>}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* PREV / NEXT */}
      {many && (
      <nav className="mx-auto mt-28 grid max-w-site grid-cols-2 border-y border-line md:mt-40" aria-label="Project navigation">
        <Link href={`${back.path}/${prev.id}`} className="group flex items-center gap-4 border-r border-line px-5 py-10 transition-colors hover:bg-ink-2 md:gap-8 md:px-10 md:py-14">
          <SmartImage src={thumb(prev)} alt="" className={`hidden ${thumbCls} shrink-0 sm:block`} imgClassName="h-full w-full object-cover" />
          <span>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-mute">← Previous</span>
            <span className="mt-2 block break-keep font-display text-[clamp(1rem,2.2vw,1.6rem)] font-semibold uppercase leading-tight tracking-[0.02em] text-paper">{prev.title}</span>
          </span>
        </Link>
        <Link href={`${back.path}/${next.id}`} className="group flex items-center justify-end gap-4 px-5 py-10 text-right transition-colors hover:bg-ink-2 md:gap-8 md:px-10 md:py-14">
          <span>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-mute">Next →</span>
            <span className="mt-2 block break-keep font-display text-[clamp(1rem,2.2vw,1.6rem)] font-semibold uppercase leading-tight tracking-[0.02em] text-paper">{next.title}</span>
          </span>
          <SmartImage src={thumb(next)} alt="" className={`hidden ${thumbCls} shrink-0 sm:block`} imgClassName="h-full w-full object-cover" />
        </Link>
      </nav>
      )}

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />
    </>
  );
}
