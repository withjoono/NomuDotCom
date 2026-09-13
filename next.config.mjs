/** @type {import('next').NextConfig} */
const nextConfig = {
  // Firebase App Hosting에서 Next.js 서버와 API를 함께 구동합니다.
  // 정적 export(output: 'export')를 쓰면 app/api/* 라우트와 Server Actions가
  // 빌드 결과물에서 통째로 빠지므로 사용하지 않습니다.
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
