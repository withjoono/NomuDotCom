import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "AI 견적 상담",
  description:
    "기획 문서 없이 지금 겪고 있는 노무 업무 문제만 말씀하시면 AI가 개발 범위를 정리하고 예상 비용 구간을 안내합니다. 노무닷컴 무료 AI 견적 상담.",
  alternates: { canonical: "/estimate" },
}

export default function EstimateLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
