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
  poster: string;
  cover: string;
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
