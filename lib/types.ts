export type SocialLink = { label: string; url: string };

export type SiteConfig = {
  artistName: string;
  role: string;
  heroTitle: string[];
  heroSubtitle: string;
  heroImage: string;
  ogImage: string;
  siteUrl: string;
  description: string;
  email: string;
  social: SocialLink[];
  showreel: { title: string; year: string; src: string; poster?: string };
  /** 홈 Matte Painting 섹션에 보여줄 작품 id (적은 순서대로, 최대 4개) */
  homeMattePainting?: string[];
};

export type Shot = {
  id: string;
  title: string;
  /** 비워두면("") 비교 슬라이더 없이 완성 이미지만 표시 */
  before: string;
  after: string;
  description?: string;
  order: number;
};

export type Project = {
  id: string;
  title: string;
  year: string;
  /** 세로 2:3 포스터 (MATTE PAINT). Etc 는 비워두면 cover 사용 */
  poster?: string;
  /** 가로 썸네일 (홈 / Etc 목록) */
  cover: string;
  /** Etc 전용: 구분 표시 (예: "Commercial", "Music Video") */
  category?: string;
  /** Etc 전용: 상세 페이지 상단 영상 (YouTube / Vimeo / MP4) */
  video?: string;
  role: string;
  scope: string[];
  description?: string;
  software: string[];
  credits?: { label: string; value: string }[];
  featured: boolean;
  order: number;
  shots: Shot[];
};

export type ConceptArtwork = {
  id: string;
  title: string;
  category?: string;
  image: string;
  /** 목록용 미리보기 (세로로 아주 긴 이미지 등). 없으면 image 사용 */
  thumb?: string;
  year?: string;
  description?: string;
  featured?: boolean;
  order: number;
};

/** Lightbox 공용 아이템 */
export type ViewerItem = {
  id: string;
  label: string; // "SHOT 01"
  title: string;
  before?: string;
  after: string;
  description?: string;
};
