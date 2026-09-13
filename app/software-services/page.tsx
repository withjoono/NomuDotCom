import type { Metadata } from "next"
import { MarketingShell, Hero, Section, Card, ServiceCards, Action, ContactCTA } from "@/components/marketing"
export const metadata: Metadata = { title: "맞춤 개발·시스템 연동", description: "기업 인사팀과 노무법인을 위한 맞춤 소프트웨어 개발, 기존 HR 시스템 연동과 단계적 기능 확장을 안내합니다.", alternates: { canonical: "/software-services" } }
export default function SoftwareServicesPage() {
  return <MarketingShell>
    <Hero eyebrow="개발 서비스" title="새로 만들거나, 쓰던 시스템에 연결하거나." description="현재 업무와 운영 환경을 먼저 확인합니다. 맞춤 시스템 구축, 기존 시스템 연동, 단계적 기능 개발 중 필요한 방식을 함께 선택합니다." />
    <Section title="상황에 맞는 개발 방식"><div className="grid gap-5 md:grid-cols-3">
      <Card title="맞춤 시스템 구축" label="엑셀·수작업을 바꾸고 싶다면"><p>업무 흐름과 역할별 권한을 정리하고 새로운 화면과 기능을 개발합니다. 데이터 이전, 검수와 운영 전환 범위를 함께 정합니다.</p></Card>
      <Card title="기존 시스템 연동" label="현재 시스템을 계속 쓰고 싶다면"><p>HRMS·ERP의 API와 이용 권한을 먼저 확인합니다. 연결 가능한 데이터와 기능을 정한 뒤 동기화와 오류 처리 방식을 설계합니다.</p></Card>
      <Card title="단계적 기능 개발" label="작은 범위부터 확인하고 싶다면"><p>상담 접수나 문서 처리처럼 우선순위가 높은 흐름부터 개발합니다. 실제 사용 피드백을 바탕으로 다음 범위의 비용과 일정을 협의합니다.</p></Card>
    </div></Section>
    <Section title="개발 가능한 노무 업무" description="기성 제품의 기능표가 아닌 맞춤 개발 범위입니다. 세부 기능과 검수 기준은 프로젝트별로 확정합니다."><ServiceCards /></Section>
    <Section title="솔루션을 바로 이용하고 싶으신가요?"><Card title="외부 서비스 노무톡"><p>노동법 AI 상담 서비스의 현재 기능과 이용 조건은 노무톡에서 확인할 수 있습니다. 이 사이트의 개발비 안내는 기업용 맞춤 개발에 대한 참고 예산입니다.</p><a href="https://nomutalk.web.app" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-blue-300 underline underline-offset-4">노무톡 열기 ↗<span className="sr-only"> (새 탭)</span></a></Card><div className="mt-6"><Action href="/services-page">비용과 계약 조건 보기</Action></div></Section>
    <ContactCTA />
  </MarketingShell>
}
