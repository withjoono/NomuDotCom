import { Action, MarketingShell, Hero, Section, ServiceCards, Card, ContactCTA } from "@/components/marketing"

export default function CapabilitiesPage() {
  return <MarketingShell>
    <Hero eyebrow="개발 가능 영역" title="우리 업무에 필요한 기능부터 선택하세요." description="인사·노무 업무를 기준으로 정리한 맞춤 개발 범위입니다. 아래 항목은 고객 구축 실적이나 판매 중인 완제품 목록이 아닙니다. 구현 범위와 연동 가능 여부는 상담에서 확인합니다." />
    <Section title="맞춤 개발 범위" description="핵심 기능부터 시작해 필요한 모듈을 연결할 수 있습니다."><ServiceCards /></Section>
    <Section title="맞춤 개발과 외부 서비스 이용은 다릅니다">
      <div className="grid gap-5 md:grid-cols-2">
        <Card title="회사 업무에 맞춰 개발" label="맞춤 개발"><p>사용자 역할, 규정, 데이터 구조와 기존 시스템을 확인해 개발 범위·예산·일정을 정합니다. 화면안과 검수 기준은 프로젝트별로 합의합니다.</p><div className="mt-5"><Action href="/services-page">비용·계약 안내</Action></div></Card>
        <Card title="노무톡" label="별도 외부 서비스"><p>노동법 AI 상담 서비스를 살펴볼 수 있는 외부 링크입니다. 현재 제공 기능과 이용 조건은 노무톡에서 확인해 주세요. 맞춤 개발 계약과 이용 조건은 별개입니다.</p><a className="mt-5 inline-block text-blue-300 underline underline-offset-4" href="https://nomutalk.web.app" target="_blank" rel="noopener noreferrer">노무톡 열기 ↗<span className="sr-only"> (새 탭)</span></a></Card>
      </div>
    </Section><ContactCTA />
  </MarketingShell>
}
