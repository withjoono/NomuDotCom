import type { Metadata } from "next"
import { MarketingShell, Hero, Section, Card, ServiceCards, ContactCTA } from "@/components/marketing"
export const metadata: Metadata = { title: "노무 AI 맞춤 개발", description: "노무 자료 검색, 문서 작성 지원, 계산과 검토 흐름을 포함한 AI 맞춤 개발 범위와 검증 항목을 안내합니다.", alternates: { canonical: "/ai-services" } }
export default function AIServicesPage() {
  return <MarketingShell>
    <Hero eyebrow="노무 AI 맞춤 개발" title="AI가 맡을 일과 사람이 확인할 일을 정합니다." description="상담 자료 검색, 문서 초안 작성, 규정 비교처럼 반복되는 업무에 AI를 적용하는 개발을 제안합니다. 아래 기능은 개발 가능 영역이며, 정확도와 적용 범위는 실제 자료로 검증한 뒤 확정합니다." />
    <Section title="업무별 AI 개발 범위" description="공통 서비스 목록의 참고 예산입니다. 규칙 기반 계산과 데이터 분석을 포함하며, 모든 기능에 생성형 AI가 필요한 것은 아닙니다."><ServiceCards ids={["chat", "rules", "contract", "analytics", "payroll"]} prices /></Section>
    <Section title="도입 전에 검증할 네 가지"><div className="grid gap-5 md:grid-cols-2">
      <Card title="답변의 근거" label="검색과 평가"><p>참조할 자료와 갱신 책임자를 정하고, 답변에 근거를 표시하는 흐름을 설계합니다. 근거가 부족한 질문을 담당자에게 넘기는 기준도 검증합니다.</p></Card>
      <Card title="계산의 재현성" label="규칙과 예외"><p>급여와 근로시간 계산은 합의한 규칙과 테스트 사례로 결과를 대조합니다. AI 설명과 계산 결과를 구분하고, 예외 처리 범위를 정합니다.</p></Card>
      <Card title="사람의 검토" label="승인과 책임"><p>문서와 답변을 누구에게 어떤 단계에서 확인받을지 정합니다. 전문가 검토의 필요 여부와 비용, 고객 측 승인 역할도 함께 협의합니다.</p></Card>
      <Card title="데이터 처리" label="권한과 외부 서비스"><p>수집할 정보, 접근 권한, 보관 범위와 AI 서비스로 전달할 항목을 확인합니다. 마스킹·접근 이력·보관 정책의 구현 범위를 정합니다.</p></Card>
    </div></Section>
    <Section title="기존 업무와 연결할 때"><Card title="자료와 연동 조건부터 확인합니다"><p>사용 중인 HR·ERP의 API 제공 여부, 데이터 형식, 외부 서비스 이용 권한을 먼저 확인합니다. 자동 신고나 외부 시스템 변경까지 필요한 경우 별도 연동 가능성 검토가 필요합니다.</p></Card></Section>
    <ContactCTA />
  </MarketingShell>
}
