import { projects, etcProjects, concepts, site } from "@/data/site";
import type { Project } from "@/lib/types";

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

export { site };

/** "matte" = MATTE PAINT 페이지, "etc" = ETC 페이지 */
export type Section = "matte" | "etc";
export const sectionInfo = {
  matte: { path: "/matte-paint", label: "Matte Paint" },
  etc: { path: "/etc", label: "Etc" },
} as const;

const sorted = (list: Project[]) => [...list].sort(byOrder).map((p) => ({ ...p, shots: [...p.shots].sort(byOrder) }));

export const getProjects = (section: Section = "matte") => sorted(section === "etc" ? etcProjects : projects);

export const getProject = (id: string, section: Section = "matte") => getProjects(section).find((p) => p.id === id);

export const getFeaturedProjects = () => {
  const ids = site.homeMattePainting ?? [];
  if (ids.length) {
    const picked = ids.map((id) => getProject(id)).filter((p): p is NonNullable<typeof p> => Boolean(p));
    if (picked.length) return picked;
  }
  const f = getProjects().filter((p) => p.featured);
  return f.length ? f : getProjects().slice(0, 4);
};

export const getAdjacentProjects = (id: string, section: Section = "matte") => {
  const list = getProjects(section);
  const i = list.findIndex((p) => p.id === id);
  return {
    prev: i > 0 ? list[i - 1] : list[list.length - 1],
    next: i < list.length - 1 ? list[i + 1] : list[0],
  };
};

export const getConcepts = () => [...concepts].sort(byOrder);
/** 홈 화면용: featured 를 먼저, 나머지를 순서대로 채워 최대 4개 */
export const getFeaturedConcepts = () => {
  const all = getConcepts();
  return [...all.filter((c) => c.featured), ...all.filter((c) => !c.featured)].slice(0, 4);
};

export const pad = (n: number) => String(n).padStart(2, "0");

/** public 폴더 경로를 실제 URL로 변환 (미리보기 환경에서는 상대경로 사용) */
export const asset = (p?: string) => {
  if (!p) return "";
  if (/^(https?:)?\/\//.test(p) || p.startsWith("data:")) return p;
  const base = typeof window !== "undefined" ? (window as unknown as { __ASSET_BASE__?: string }).__ASSET_BASE__ : undefined;
  return base !== undefined ? base + p.replace(/^\//, "") : p;
};

/** 영상 주소 판별: mp4 / youtube / vimeo */
export const parseVideo = (src: string) => {
  const yt = src.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { kind: "youtube" as const, id: yt[1] };
  const vm = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { kind: "vimeo" as const, id: vm[1] };
  return { kind: "file" as const, id: src };
};
