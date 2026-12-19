/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 클라우드플레어용 빌드(npm run cf:build)만 정적 파일로 내보낸다. 버셀 빌드는 그대로.
  ...(process.env.CF_BUILD ? { output: "export" } : {}),
};
module.exports = nextConfig;
