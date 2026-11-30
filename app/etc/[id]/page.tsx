import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailPage from "@/components/pages/ProjectDetailPage";
import { getProject, getProjects } from "@/lib/content";

// data/site.ts 의 etcProjects 마다 상세 페이지를 자동 생성
export function generateStaticParams() {
  return getProjects("etc").map((p) => ({ id: p.id }));
}
export const dynamicParams = false;

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = getProject(id, "etc");
  if (!p) return {};
  return { title: p.title, description: p.description, openGraph: { title: p.title, description: p.description, images: [{ url: p.cover }] } };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!getProject(id, "etc")) notFound();
  return <ProjectDetailPage id={id} section="etc" />;
}
