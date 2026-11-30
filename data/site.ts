/* ============================================================================
 *  콘텐츠 데이터 파일 — 사이트의 모든 글, 이미지, 영상 정보는 이 파일에서만 수정합니다.
 *  디자인 코드(components/)는 건드리지 않아도 됩니다.
 *
 *  · 이미지/영상 경로는 public 폴더 기준입니다.
 *    예) public/images/hero/hero.jpg  →  "/images/hero/hero.jpg"
 *  · YouTube / Vimeo / 외부 URL도 그대로 넣을 수 있습니다.
 *  · 현재 값은 모두 교체용 플레이스홀더입니다 (PROJECT 01, 20XX 등).
 * ========================================================================== */

import type { SiteConfig, Project, ConceptArtwork } from "@/lib/types";

/* ---------------------------------------------------------------------------
 *  1. 사이트 정보
 * ------------------------------------------------------------------------- */
export const site: SiteConfig = {
  artistName: "SON DA YOUNG",
  role: "Digital Matte Painter / Visual Artist",
  heroTitle: ["Digital Matte Painter", "& Visual Artist"],
  heroSubtitle: "Crafting Worlds Beyond Reality.",
  heroImage: "/images/hero/hero.jpg",
  // 사이트 공유 시 보이는 대표 이미지 (Open Graph)
  ogImage: "/images/hero/hero.jpg",
  siteUrl: "https://sonda-blush.vercel.app", // 도메인을 바꾸면 여기도 변경
  description:
    "Portfolio of a digital matte painter — matte painting, VFX breakdowns, showreel and concept art for film and television.",
  email: "sonda545@gmail.com",
  // SNS 추가 예시: { label: "ArtStation", url: "https://www.artstation.com/아이디" },
  social: [
    { label: "Instagram", url: "https://www.instagram.com/da__yy_s/" },
  ],
  showreel: {
    title: "Showreel",
    year: "2019", // 비워두면 연도를 표시하지 않음
    // 아래 중 하나만 넣으면 됩니다.
    //  · MP4 파일:   "/videos/showreel.mp4"
    //  · YouTube:   "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    //  · Vimeo:     "https://vimeo.com/000000000"
    src: "https://www.youtube.com/watch?v=j-ycoB2oKks",
    // 재생 전 썸네일. 비워두면 YouTube 썸네일을 자동 사용
    poster: "",
  },
};

/* ---------------------------------------------------------------------------
 *  2. 프로젝트 (MATTE PAINT 페이지)
 *  · 여기에 항목을 하나 추가하면 포스터와 상세 페이지(/matte-paint/<id>)가 자동 생성됩니다.
 *  · id 는 영문 소문자·숫자·하이픈만 사용하세요. (예: "project-09")
 *  · shots 의 before 를 비워두면(""), 비교 슬라이더 없이 완성 이미지만 크게 보여줍니다.
 *  · order 가 작은 순서대로 표시됩니다.
 * ------------------------------------------------------------------------- */
const SCOPE = ["Environment Matte Painting", "Set Extension"];
// 예시 값 — 실제 사용한 소프트웨어로 수정하세요.
const SOFTWARE = ["Photoshop", "Nuke"];
const CREDITS = [{ label: "VFX Studio", value: "STUDIO NAME" }];

const shot = (
  project: string,
  n: number,
  title: string,
  description: string,
  hasBefore = true,
) => ({
  id: `shot-${String(n).padStart(2, "0")}`,
  title,
  before: hasBefore ? `/images/projects/${project}/shot-${String(n).padStart(2, "0")}-before.jpg` : "",
  after: `/images/projects/${project}/shot-${String(n).padStart(2, "0")}-after.jpg`,
  description,
  order: n,
});

export const projects: Project[] = [
  {
    id: "project-01",
    title: "PROJECT 01",
    year: "20XX",
    poster: "/images/posters/project-01.jpg",
    cover: "/images/projects/project-01/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: SCOPE,
    description: "Project description placeholder. Replace with a short synopsis and your contribution.",
    software: SOFTWARE,
    credits: CREDITS,
    featured: true,
    order: 1,
    shots: [
      shot("project-01", 1, "Skyline & Park Build", "Sky replacement, skyline extension and a 3D park built over the greenhouse roofs."),
      shot("project-01", 2, "Season & Facade Update", "Foliage season change, facade clean-up and signage addition."),
    ],
  },
  {
    id: "project-02",
    title: "PROJECT 02",
    year: "20XX",
    poster: "/images/posters/project-02.jpg",
    cover: "/images/projects/project-02/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: SCOPE,
    description: "Project description placeholder.",
    software: SOFTWARE,
    credits: CREDITS,
    featured: false,
    order: 2,
    shots: [
      shot("project-02", 1, "Airfield Panorama", "Full environment built around isolated aircraft elements — sky, runway and terminal skyline."),
    ],
  },
  {
    id: "project-03",
    title: "PROJECT 03",
    year: "20XX",
    poster: "/images/posters/project-03.jpg",
    cover: "/images/projects/project-03/shot-03-after.jpg",
    role: "Digital Matte Painter",
    scope: [...SCOPE, "Period Set Dressing"],
    description: "Project description placeholder.",
    software: SOFTWARE,
    credits: CREDITS,
    featured: true,
    order: 3,
    shots: [
      shot("project-03", 1, "Night Blossoms", "Cherry-blossom set dressing added to a night exterior plate."),
      shot("project-03", 2, "Period Facade", "Covered facade rebuilt with period tiles, vintage signage and a blossom tree."),
      shot("project-03", 3, "Period Street", "Modern elements replaced with a period overpass, storefronts and bare winter trees."),
      shot("project-03", 4, "Clean Matte Plate", "Clean background matte used for the street shot.", false),
    ],
  },
  {
    id: "project-04",
    title: "PROJECT 04",
    year: "20XX",
    poster: "/images/posters/project-04.jpg",
    cover: "/images/projects/project-04/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [...SCOPE, "Seasonal Replacement"],
    description: "Project description placeholder.",
    software: SOFTWARE,
    credits: CREDITS,
    featured: true,
    order: 4,
    shots: [
      shot("project-04", 1, "Autumn Treeline", "Summer foliage replaced with a late-autumn treeline."),
      shot("project-04", 2, "Training Ground", "Seasonal foliage replacement across a stitched wide plate."),
      shot("project-04", 3, "Moving Vehicle — 1003F", "Foliage replacement under heavy motion blur, frame 1003."),
      shot("project-04", 4, "Moving Vehicle — 1020F", "Same shot, frame 1020."),
      shot("project-04", 5, "Guard Post", "Foliage replacement for a group shot."),
      shot("project-04", 6, "Projection Matte", "Panoramic matte painted for camera projection.", false),
    ],
  },
  {
    id: "project-05",
    title: "PROJECT 05",
    year: "20XX",
    poster: "/images/posters/project-05.jpg",
    cover: "/images/projects/project-05/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: SCOPE,
    description: "Project description placeholder.",
    software: SOFTWARE,
    credits: CREDITS,
    featured: false,
    order: 5,
    shots: [shot("project-05", 1, "Frost Night", "Frost and snow added across a traditional village at night.")],
  },
  {
    id: "project-06",
    title: "PROJECT 06",
    year: "20XX",
    poster: "/images/posters/project-06.jpg",
    cover: "/images/projects/project-06/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [...SCOPE, "Bluescreen / Greenscreen Replacement"],
    description: "Project description placeholder.",
    software: SOFTWARE,
    credits: CREDITS,
    featured: true,
    order: 6,
    shots: [shot("project-06", 1, "Station Extension", "Greenscreen replaced with a station and city environment.")],
  },
  {
    id: "project-07",
    title: "PROJECT 07",
    year: "20XX",
    poster: "/images/posters/project-07.jpg",
    cover: "/images/projects/project-07/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: ["Digital Make-up", "Creature Paint"],
    description: "Project description placeholder.",
    software: SOFTWARE,
    credits: CREDITS,
    featured: false,
    order: 7,
    shots: [
      shot("project-07", 1, "Butterfly", "Partial prop completed into a full butterfly."),
      shot("project-07", 2, "Eyes — v01", "Clouded-eye look development, version 01."),
      shot("project-07", 3, "Eyes — v02", "Version 02 with irritated sclera."),
      shot("project-07", 4, "Eyes — v03", "Version 03 with heavier veining."),
      shot("project-07", 5, "Decay", "Facial decay and cracked wall paint-over."),
      shot("project-07", 6, "Limb Distortion", "Skin bruising and limb deformation paint-over."),
    ],
  },
  {
    id: "project-08",
    title: "PROJECT 08",
    year: "20XX",
    poster: "/images/posters/project-08.jpg",
    cover: "/images/projects/project-08/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [...SCOPE, "Signage Replacement"],
    description: "Project description placeholder.",
    software: SOFTWARE,
    credits: CREDITS,
    featured: false,
    order: 8,
    shots: [shot("project-08", 1, "Night Signage", "Building signage replaced and extended with new light sources.")],
  },
];

/* ---------------------------------------------------------------------------
 *  3. ETC — 광고 · 뮤직비디오 등 (ETC 페이지)
 *  · 사용법은 위 프로젝트와 같습니다. 주소는 /etc/<id> 로 자동 생성됩니다.
 *  · cover: 가로 16:9 썸네일 / category: "Commercial", "Music Video" 등
 *  · video: YouTube·Vimeo 링크 또는 MP4 경로 (없으면 "" 또는 줄 삭제)
 *  · 이미지 폴더 예: public/images/etc/etc-01/shot-01-after.jpg
 *  · 아래 두 항목은 레이아웃 확인용 샘플입니다. 실제 작업으로 교체하거나 삭제하세요.
 * ------------------------------------------------------------------------- */
const etcShot = (project: string, n: number, title: string, description: string, hasBefore = true) => ({
  id: `shot-${String(n).padStart(2, "0")}`,
  title,
  before: hasBefore ? `/images/etc/${project}/shot-${String(n).padStart(2, "0")}-before.jpg` : "",
  after: `/images/etc/${project}/shot-${String(n).padStart(2, "0")}-after.jpg`,
  description,
  order: n,
});

export const etcProjects: Project[] = [
  {
    id: "etc-01",
    title: "COMMERCIAL 01",
    year: "",
    category: "Commercial",
    cover: "/images/etc/etc-01/cover.jpg",
    video: "",
    role: "Digital Matte Painter",
    scope: ["Matte Painting"],
    description: "Placeholder — replace with a commercial project.",
    software: [],
    featured: false,
    order: 1,
    shots: [etcShot("etc-01", 1, "Shot title", "Placeholder shot.", false)],
  },
  {
    id: "etc-02",
    title: "MUSIC VIDEO 01",
    year: "",
    category: "Music Video",
    cover: "/images/etc/etc-02/cover.jpg",
    video: "",
    role: "Digital Matte Painter",
    scope: ["Matte Painting"],
    description: "Placeholder — replace with a music video project.",
    software: [],
    featured: false,
    order: 2,
    shots: [etcShot("etc-02", 1, "Shot title", "Placeholder shot.", false)],
  },
];

/* ---------------------------------------------------------------------------
 *  4. 콘셉트 아트 (CONCEPT 페이지)
 *  · featured: true 인 항목이 홈 화면 CONCEPT 섹션에 표시됩니다 (최대 4개).
 * ------------------------------------------------------------------------- */
export const concepts: ConceptArtwork[] = [
  { id: "concept-01", title: "CONCEPT 01", category: "Environment Concept", image: "/images/concept/concept-01.jpg", description: "Placeholder — replace with your concept art.", featured: true, order: 1 },
  { id: "concept-02", title: "CONCEPT 02", category: "World Building", image: "/images/concept/concept-02.jpg", description: "Placeholder — replace with your concept art.", featured: true, order: 2 },
  { id: "concept-03", title: "CONCEPT 03", category: "Cinematic Concept", image: "/images/concept/concept-03.jpg", description: "Placeholder — replace with your concept art.", featured: true, order: 3 },
  { id: "concept-04", title: "CONCEPT 04", category: "Environment Concept", image: "/images/concept/concept-04.jpg", description: "Placeholder — replace with your concept art.", featured: false, order: 4 },
  { id: "concept-05", title: "CONCEPT 05", category: "Architecture", image: "/images/concept/concept-05.jpg", description: "Placeholder — replace with your concept art.", featured: true, order: 5 },
  { id: "concept-06", title: "CONCEPT 06", category: "Personal Artwork", image: "/images/concept/concept-06.jpg", description: "Placeholder — replace with your concept art.", featured: false, order: 6 },
];
