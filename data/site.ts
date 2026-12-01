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
  heroImage: "/images/hero/hero-clouds.jpg",
  // 사이트 공유 시 보이는 대표 이미지 (Open Graph)
  ogImage: "/images/hero/hero-clouds.jpg",
  siteUrl: "https://sonda-blush.vercel.app", // 도메인을 바꾸면 여기도 변경
  description:
    "Portfolio of a digital matte painter — matte painting, VFX breakdowns, showreel and concept art for film and television.",
  email: "sonda545@gmail.com",
  // SNS 추가 예시: { label: "ArtStation", url: "https://www.artstation.com/아이디" },
  social: [
    { label: "Instagram", url: "https://www.instagram.com/da__yy_s/" },
  ],
  // 홈 화면 Matte Painting 섹션에 보여줄 작품 (아래 projects 의 id, 적은 순서대로 최대 4개)
  homeMattePainting: ["seulpeun-yeoldae", "pureun-gil", "kim-bujang", "made-in-korea"],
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
 *  2. 프로젝트 (MATTE PAINT 페이지) — 최신순
 *  · 항목을 하나 추가하면 포스터와 상세 페이지(/matte-paint/<id>)가 자동 생성됩니다.
 *  · id 는 영문 소문자·숫자·하이픈만 사용하세요. 이미지 폴더 이름과 같아야 합니다.
 *  · shot(...) 끝에 false 가 붙은 컷은 BEFORE 없이 한 장으로 보여줍니다.
 *  · order 가 작은 순서대로 표시됩니다 (1 = 맨 앞).
 *  · 홈 화면 Matte Painting 섹션의 작품과 순서는 위 site.homeMattePainting 에서 정합니다.
 *  · scope(작업 범위) · software · description 을 채우면 상세 페이지에 표시되고, 비워두면 숨겨집니다.
 * ------------------------------------------------------------------------- */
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
    id: "seulpeun-yeoldae",
    title: "슬픈 열대",
    year: "2026",
    category: "영화",
    poster: "/images/posters/seulpeun-yeoldae.jpg",
    cover: "/images/projects/seulpeun-yeoldae/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: true,
    order: 1,
    shots: [
      shot("seulpeun-yeoldae", 1, "Night Street", "Street buildings replaced with a curved apartment block, frame extended."),
      shot("seulpeun-yeoldae", 2, "Apartment Block", "Building replaced with a curved apartment block at dusk, frame extended."),
      shot("seulpeun-yeoldae", 3, "Wound", "Neck wound and blood enhanced."),
    ],
  },
  {
    id: "pureun-gil",
    title: "푸른길",
    year: "2026",
    category: "드라마",
    poster: "/images/posters/pureun-gil.jpg",
    cover: "/images/projects/pureun-gil/shot-02-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: true,
    order: 2,
    shots: [
      shot("pureun-gil", 1, "Limb Distortion", "Skin and limb deformation paint-over."),
      shot("pureun-gil", 2, "Night Signage", "Building signage replaced and extended."),
    ],
  },
  {
    id: "esquire",
    title: "에스콰이어: 변호사를 꿈꾸는 변호사들",
    year: "2025",
    category: "드라마",
    poster: "/images/posters/esquire.jpg",
    cover: "/images/projects/esquire/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 3,
    shots: [
      shot("esquire", 1, "Butterfly", "Partial prop completed into a full butterfly."),
    ],
  },
  {
    id: "kim-bujang",
    title: "서울 자가에 대기업 다니는 김 부장 이야기",
    year: "2025",
    category: "드라마",
    poster: "/images/posters/kim-bujang.jpg",
    cover: "/images/projects/kim-bujang/shot-02-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: true,
    order: 4,
    shots: [
      shot("kim-bujang", 1, "Skyline & Park", "Sky replacement, skyline and a 3D park built over the greenhouse roofs."),
      shot("kim-bujang", 2, "Forest & Facade", "Hillside changed to full foliage and signage added to the building."),
    ],
  },
  {
    id: "concrete-market",
    title: "콘크리트 마켓",
    year: "2025",
    category: "드라마",
    poster: "/images/posters/concrete-market.jpg",
    cover: "/images/projects/concrete-market/shot-02-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 5,
    shots: [
      shot("concrete-market", 1, "Decay", "Facial decay and cracked wall paint-over."),
      shot("concrete-market", 2, "Rubble", "Greenscreen replaced with collapsed rubble."),
    ],
  },
  {
    id: "made-in-korea",
    title: "메이드 인 코리아",
    year: "2025",
    category: "드라마",
    poster: "/images/posters/made-in-korea.jpg",
    cover: "/images/projects/made-in-korea/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 6,
    shots: [
      shot("made-in-korea", 1, "Airfield", "Sky, runway and terminal environment built around the aircraft elements."),
    ],
  },
  {
    id: "cashero",
    title: "캐셔로",
    year: "2025",
    category: "드라마",
    poster: "/images/posters/cashero.jpg",
    cover: "/images/projects/cashero/shot-04-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 7,
    shots: [
      shot("cashero", 1, "Eyes — v01", "Clouded-eye look development, version 01."),
      shot("cashero", 2, "Eyes — v02", "Version 02 with irritated sclera."),
      shot("cashero", 3, "Eyes — v03", "Version 03 with heavier veining."),
      shot("cashero", 4, "Floor Cracks", "Cracks added across the mall floor."),
    ],
  },
  {
    id: "hwangya",
    title: "황야",
    year: "2024",
    category: "영화",
    poster: "/images/posters/hwangya.jpg",
    cover: "/images/projects/hwangya/shot-02-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 8,
    shots: [
      shot("hwangya", 1, "Wound", "Injury make-up enhanced."),
      shot("hwangya", 2, "Ruined Road", "Night ruins built around the road."),
      shot("hwangya", 3, "Ruins Extension", "Wide ruins extended from the original plate.", false),
    ],
  },
  {
    id: "pokgun",
    title: "폭군",
    year: "2024",
    category: "드라마",
    poster: "/images/posters/pokgun.jpg",
    cover: "/images/projects/pokgun/shot-03-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 9,
    shots: [
      shot("pokgun", 1, "Through the Glass", "Facial injury seen through glass."),
      shot("pokgun", 2, "Blood", "Blood and wounds enhanced."),
      shot("pokgun", 3, "Lobby", "Blood added across the lobby floor."),
    ],
  },
  {
    id: "concrete-utopia",
    title: "콘크리트 유토피아",
    year: "2023",
    category: "영화",
    poster: "/images/posters/concrete-utopia.jpg",
    cover: "/images/projects/concrete-utopia/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 10,
    shots: [
      shot("concrete-utopia", 1, "Ruined City", "Wide matte of the collapsed city.", false),
      shot("concrete-utopia", 2, "Collapsed Building", "Collapsed building and debris."),
      shot("concrete-utopia", 3, "Debris Detail", "Rubble detail added."),
    ],
  },
  {
    id: "moving",
    title: "무빙",
    year: "2023",
    category: "드라마",
    poster: "/images/posters/moving.jpg",
    cover: "/images/projects/moving/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 11,
    shots: [
      shot("moving", 1, "Night Blossoms", "Cherry blossoms added to a night exterior."),
    ],
  },
  {
    id: "beopjjeon",
    title: "법쩐",
    year: "2023",
    category: "드라마",
    poster: "/images/posters/beopjjeon.jpg",
    cover: "/images/projects/beopjjeon/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 12,
    shots: [
      shot("beopjjeon", 1, "Mountain Backdrop", "Snow-capped mountains added behind the hangar."),
    ],
  },
  {
    id: "yacha",
    title: "야차",
    year: "2022",
    category: "영화",
    poster: "/images/posters/yacha.jpg",
    cover: "/images/projects/yacha/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 13,
    shots: [
      shot("yacha", 1, "Aerial City", "City skyline and foreground buildings in an aerial shot."),
      shot("yacha", 2, "Night City", "Night skyline and city lights added above the parking lot."),
      shot("yacha", 3, "Window View", "Night city view added beyond the window."),
    ],
  },
  {
    id: "hunt",
    title: "헌트",
    year: "2022",
    category: "영화",
    poster: "/images/posters/hunt.jpg",
    cover: "/images/projects/hunt/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 14,
    shots: [
      shot("hunt", 1, "Coastline", "Sea and coastline added to the landscape."),
      shot("hunt", 2, "Interior — 1001f", "Background replaced, frame 1001."),
      shot("hunt", 3, "Interior — 1038f", "Same shot, frame 1038."),
    ],
  },
  {
    id: "insaengeun-areumdawo",
    title: "인생은 아름다워",
    year: "2022",
    category: "영화",
    poster: "/images/posters/insaengeun-areumdawo.jpg",
    cover: "/images/projects/insaengeun-areumdawo/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 15,
    shots: [
      shot("insaengeun-areumdawo", 1, "Ginkgo Street", "Autumn ginkgo trees added and frame extended."),
      shot("insaengeun-areumdawo", 2, "Theater Square", "Bluescreen replaced with period theater signage and buildings."),
      shot("insaengeun-areumdawo", 3, "Snowfield", "Snow landscape extended around the plate."),
    ],
  },
  {
    id: "seolganghwa",
    title: "설강화",
    year: "2021",
    category: "드라마",
    poster: "/images/posters/seolganghwa.jpg",
    cover: "/images/projects/seolganghwa/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 16,
    shots: [
      shot("seolganghwa", 1, "Period Facade", "Covered facade rebuilt with period tiles, vintage signage and a blossom tree."),
      shot("seolganghwa", 2, "Period Street", "Modern elements replaced with a period overpass, storefronts and bare winter trees."),
      shot("seolganghwa", 3, "Clean Matte", "Background matte for the street shot.", false),
      shot("seolganghwa", 4, "Autumn Treeline", "Summer foliage replaced with a late-autumn treeline."),
      shot("seolganghwa", 5, "Training Ground", "Seasonal foliage replacement across a stitched plate."),
      shot("seolganghwa", 6, "Moving Jeep — 1003F", "Foliage replacement under heavy motion blur, frame 1003."),
      shot("seolganghwa", 7, "Moving Jeep — 1020F", "Same shot, frame 1020."),
      shot("seolganghwa", 8, "Projection Matte", "Panoramic matte painted for camera projection.", false),
      shot("seolganghwa", 9, "Guard Post", "Foliage replacement for a group shot."),
    ],
  },
  {
    id: "dambo",
    title: "담보",
    year: "2020",
    category: "영화",
    poster: "/images/posters/dambo.jpg",
    cover: "/images/projects/dambo/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 17,
    shots: [
      shot("dambo", 1, "Sunset Sky", "Sky replaced with a sunset over the neighborhood."),
    ],
  },
  {
    id: "samjin-group",
    title: "삼진그룹 영어토익반",
    year: "2020",
    category: "영화",
    poster: "/images/posters/samjin-group.jpg",
    cover: "/images/projects/samjin-group/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 18,
    shots: [
      shot("samjin-group", 1, "Period Signage", "Storefront signage replaced for the period."),
      shot("samjin-group", 2, "Injured Dog", "Wounds and blood stains painted onto the dog."),
    ],
  },
  {
    id: "jumanji3-screenx",
    title: "쥬만지3 SCREEN X",
    year: "2019",
    category: "영화",
    poster: "/images/posters/jumanji3-screenx.jpg",
    cover: "/images/projects/jumanji3-screenx/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 19,
    shots: [
      shot("jumanji3-screenx", 1, "ScreenX Sky Extension 01", "Center frame extended to the ScreenX side panels with a painted sky.", false),
      shot("jumanji3-screenx", 2, "ScreenX Sky Extension 02", "Center frame extended to the ScreenX side panels with a painted sky.", false),
      shot("jumanji3-screenx", 3, "ScreenX Sky Extension 03", "Center frame extended to the ScreenX side panels with a painted sky.", false),
    ],
  },
  {
    id: "item",
    title: "아이템",
    year: "2019",
    category: "드라마",
    poster: "/images/posters/item.jpg",
    cover: "/images/projects/item/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 20,
    shots: [
      shot("item", 1, "Station Extension", "Greenscreen replaced with a station and city environment."),
    ],
  },
  {
    id: "cheonmun",
    title: "천문: 하늘에 묻는다",
    year: "2019",
    category: "영화",
    poster: "/images/posters/cheonmun.jpg",
    cover: "/images/projects/cheonmun/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 21,
    shots: [
      shot("cheonmun", 1, "Palace Sky", "Mountain backdrop replaced with sky and distant palace roofs."),
    ],
  },
  {
    id: "7nyeonui-bam",
    title: "7년의 밤",
    year: "2018",
    category: "영화",
    poster: "/images/posters/7nyeonui-bam.jpg",
    cover: "/images/projects/7nyeonui-bam/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 22,
    shots: [
      shot("7nyeonui-bam", 1, "Key Visual", "Original plate extended into the key visual.", false),
    ],
  },
  {
    id: "wanbyeokhan-tain",
    title: "완벽한 타인",
    year: "2018",
    category: "영화",
    poster: "/images/posters/wanbyeokhan-tain.jpg",
    cover: "/images/projects/wanbyeokhan-tain/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 23,
    shots: [
      shot("wanbyeokhan-tain", 1, "Night Neighborhood", "Greenscreen replaced with a night hillside neighborhood."),
      shot("wanbyeokhan-tain", 2, "Matte", "Full matte painting for the shot.", false),
    ],
  },
  {
    id: "gangcheolbi",
    title: "강철비",
    year: "2017",
    category: "영화",
    poster: "/images/posters/gangcheolbi.jpg",
    cover: "/images/projects/gangcheolbi/shot-01-after.jpg",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 24,
    shots: [
      shot("gangcheolbi", 1, "Convention Center", "Building damage and debris added across the plaza."),
      shot("gangcheolbi", 2, "Plaza Aftermath", "Debris and damage added across the plaza."),
    ],
  },
];

/* ---------------------------------------------------------------------------
 *  3. ETC — 광고 · 뮤직비디오 등 (ETC 페이지)
 *  · 사용법은 위 프로젝트와 같습니다. 주소는 /etc/<id> 로 자동 생성됩니다.
 *  · cover: 가로 16:9 썸네일 / category: "Commercial", "Music Video" 등
 *  · video: YouTube·Vimeo 링크 또는 MP4 경로 (없으면 "" 또는 줄 삭제)
 *  · 이미지 폴더 예: public/images/etc/etc-01/shot-01-after.jpg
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
    id: "ad-background",
    title: "PONY",
    year: "",
    category: "Commercial",
    cover: "/images/etc/ad-background/cover.jpg",
    video: "",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 1,
    shots: [
      etcShot("ad-background", 1, "8K Background", "8K sky and cloud background with a tower.", false),
    ],
  },
  {
    id: "love-me",
    title: "러브미",
    year: "",
    category: "",
    cover: "/images/etc/love-me/cover.jpg",
    video: "",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 2,
    shots: [
      etcShot("love-me", 1, "Cleanup", "Green element removed from the shot."),
    ],
  },
  {
    id: "mv-puppet",
    title: "XG — PUPPET SHOW",
    year: "",
    category: "Music Video",
    cover: "/images/etc/mv-puppet/cover.jpg",
    video: "",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 3,
    shots: [
      etcShot("mv-puppet", 1, "White Desert", "Greenscreen replaced with a white desert landscape."),
    ],
  },
  {
    id: "mv-clyua",
    title: "CLOSE YOUR EYES — SOB",
    year: "",
    category: "Music Video",
    cover: "/images/etc/mv-clyua/cover.jpg",
    video: "",
    role: "Digital Matte Painter",
    scope: [],
    description: "",
    software: [],
    featured: false,
    order: 4,
    shots: [
      etcShot("mv-clyua", 1, "Storm Sky", "Figure composited into a stormy sky over the city, frame extended.", false),
    ],
  },
];


/* ---------------------------------------------------------------------------
 *  4. 콘셉트 아트 (CONCEPT 페이지)
 *  · 홈 화면 CONCEPT 섹션에는 featured: true 인 항목이 먼저, 나머지가 순서대로 채워집니다 (최대 4개).
 * ------------------------------------------------------------------------- */
export const concepts: ConceptArtwork[] = [
  { id: "hwangya-concept-01", title: "황야 — Concept 01", year: "2024", image: "/images/concept/hwangya-concept-01.jpg", description: "", featured: true, order: 1 },
  { id: "hwangya-concept-02", title: "황야 — Concept 02", year: "2024", image: "/images/concept/hwangya-concept-02.jpg", description: "", featured: false, order: 2 },
  { id: "hwangya-concept-03", title: "황야 — Concept 03", year: "2024", image: "/images/concept/hwangya-concept-03.jpg", description: "", featured: false, order: 3 },
  // 세로로 긴 이미지는 thumb(목록용 윗부분)을 따로 두고, 클릭하면 전체를 세로 스크롤로 보여줍니다
  { id: "samjin-credit-01", title: "삼진그룹 영어토익반 — End Credit Concept 01", year: "2020", image: "/images/concept/samjin-credit-02.jpg", thumb: "/images/concept/samjin-credit-02-thumb.jpg", description: "", featured: false, order: 4 },
  { id: "samjin-credit-02", title: "삼진그룹 영어토익반 — End Credit Concept 02", year: "2020", image: "/images/concept/samjin-credit-01.jpg", thumb: "/images/concept/samjin-credit-01-thumb.jpg", description: "", featured: false, order: 5 },
];
