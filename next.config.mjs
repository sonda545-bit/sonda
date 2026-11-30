/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 고해상도 원본 이미지를 그대로 사용 (확대 시 선명도 유지)
  images: { unoptimized: true },
};
export default nextConfig;
