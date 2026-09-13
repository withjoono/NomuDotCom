import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "노무 소프트웨어 개발 가능 영역",
  description:
    "인사·근태·급여·전자근로계약·노동법 AI 등 맞춤 개발 가능한 업무 범위를 소개합니다. 실제 구현 범위와 비용은 상담에서 확인합니다.",
  alternates: { canonical: "/case-studies" },
}

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
