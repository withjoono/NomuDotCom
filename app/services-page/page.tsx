import type { Metadata } from "next"
import { MarketingShell, Hero, Section, ServiceCards, Card, Agreement, ContactCTA } from "@/components/marketing"
export const metadata: Metadata = { title: "개발 비용·계약 안내", description: "노무 분야 맞춤 개발의 참고 예산과 견적 변수, 수정·검수·인수인계·운영 지원 조건을 안내합니다.", alternates: { canonical: "/services-page" } }
export default function PricingPage() {
  return <MarketingShell>
    <Hero eyebrow="비용·계약 안내" title="무엇을 만드는지 정한 뒤, 비용을 확정합니다." description="기능별 예산 범위를 먼저 확인하고, 실제 업무와 연동 조건을 바탕으로 견적을 구체화합니다. 개발비와 외부 이용료, 운영 지원 비용을 구분해 검토합니다." />
    <Section title="맞춤 개발 참고 예산" description="각 금액은 해당 범위의 초기 검토용이며, 여러 기능을 묶는 경우 공통 기능과 연동 범위를 확인해 다시 산정합니다."><ServiceCards prices /></Section>
    <Section title="견적에서 나눠 확인할 비용"><div className="grid gap-5 md:grid-cols-3">
      <Card title="초기 개발비" label="구축"><p>기획·화면 설계·개발·검수·인수인계의 포함 범위를 정합니다. 데이터 이전과 외부 연동의 포함 여부도 확인합니다.</p></Card>
      <Card title="외부 서비스 이용료" label="운영 실비"><p>클라우드, AI API, 전자서명, 문자 등의 사용료입니다. 사용량과 공급업체 요금에 따라 달라지며 부담 주체를 정합니다.</p></Card>
      <Card title="유지보수·추가 개발비" label="계속 운영"><p>하자보수와 운영 지원, 신규 기능 추가를 구분합니다. 지원 기간과 시간대, 대응 수준에 따라 별도로 협의합니다.</p></Card>
    </div></Section>
    <Section title="계약 전에 함께 확인합니다" description="세부 조건은 프로젝트별 제안서와 계약서에서 확정합니다. 아래 항목을 기준으로 포함 범위와 책임을 명확하게 정리합니다."><Agreement /></Section>
    <ContactCTA />
  </MarketingShell>
}
