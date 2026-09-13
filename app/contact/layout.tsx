import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "문의하기",
  description:
    "인사관리 시스템, 근태·급여 플랫폼, 노동법 AI 도입을 검토 중이시라면 전화 070-4448-6960 또는 문의 양식으로 연락 주세요. 노무닷컴이 범위와 비용을 정리해 드립니다.",
  alternates: { canonical: "/contact" },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
