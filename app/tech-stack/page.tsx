import type { Metadata } from "next"
import { MarketingShell, Hero, Section, Card, ContactCTA } from "@/components/marketing"
export const metadata: Metadata = { title: "AI 설계·검증 방식", description: "노무 AI 개발에서 자료 검색, 계산, 평가와 담당자 검토 범위를 정하는 방식을 설명합니다.", alternates: { canonical: "/tech-stack" } }
export default function AITechPage() {
  return <MarketingShell><Hero eyebrow="AI 설계·검증 방식" title="기술 선택의 기준은 업무와 검증 가능성입니다." description="모델 이름만으로 결과의 품질을 보장할 수는 없습니다. 사용할 자료, 평가할 사례, 응답이 어려울 때의 처리 방식부터 정합니다." />
    <Section title="프로젝트에서 검토하는 구성"><div className="grid gap-5 md:grid-cols-2">
      <Card title="자료 검색과 근거 표시"><p>법령·내부 규정 등 사용할 자료의 범위와 갱신 주체를 확인합니다. 검색 결과를 답변 근거로 연결하고, 자료가 부족한 경우의 안내 방식을 설계합니다.</p></Card>
      <Card title="문서 추출과 정리"><p>문서 형식과 스캔 품질을 확인한 뒤 필요한 항목을 추출하는 방식을 선택합니다. 샘플 자료를 대조해 인식 오류와 사람의 보정 범위를 확인합니다.</p></Card>
      <Card title="규칙 기반 계산"><p>정해진 산식은 계산 로직으로 구현하고 검증 사례와 대조합니다. 생성형 AI는 설명이나 초안 작성 등 구분된 역할로 검토합니다.</p></Card>
      <Card title="평가와 운영 기준"><p>정확성·응답 시간·이용 비용의 평가 기준과 테스트 사례를 정합니다. 모델이나 자료가 변경될 때 재검증할 범위도 운영 계획에 포함합니다.</p></Card>
    </div></Section><ContactCTA /></MarketingShell>
}
