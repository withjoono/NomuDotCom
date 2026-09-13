import type { Metadata } from "next"
import { MarketingShell, Hero, Section, Card, Agreement, ContactCTA } from "@/components/marketing"
import { COMPANY } from "@/lib/site"
export const metadata: Metadata = { title: "회사·협업 방식", description: "노무닷컴 운영 회사와 업무 중심의 개발 방식, 담당 역할·검수·운영 책임을 확인하는 절차를 소개합니다.", alternates: { canonical: "/our-advantages" } }
export default function CompanyPage() {
  return <MarketingShell>
    <Hero eyebrow="회사·협업 방식" title="업무를 이해하는 것부터 개발을 시작합니다." description="노무닷컴은 기업 인사팀과 노무법인을 위한 소프트웨어 개발 서비스를 제공합니다. 업무의 용어, 규정과 예외 상황을 정리하고 실제 사용자가 확인할 수 있는 형태로 구체화합니다." />
    <Section title="함께 일할 때 중요하게 생각하는 것"><div className="grid gap-5 md:grid-cols-3">
      <Card title="업무 기준으로 설계" label="01"><p>기술 이름보다 어떤 자료를 누가 입력하고 검토하는지 먼저 확인합니다. 회사별 규정과 예외는 기능 정의에 반영합니다.</p></Card>
      <Card title="중간 결과로 확인" label="02"><p>화면안과 동작을 확인하며 기대를 맞춥니다. 결정된 범위와 변경 요청을 구분해 일정과 비용을 협의합니다.</p></Card>
      <Card title="운영까지 범위 합의" label="03"><p>검수, 데이터 이전, 계정과 문서 인계, 운영 지원을 계약 전에 확인합니다. 고객 담당자와 개발 담당자의 역할도 정합니다.</p></Card>
    </div></Section>
    <Section title="운영 회사"><dl className="grid gap-0 rounded-2xl border border-white/10 px-6 md:grid-cols-2">{[
      ["법인명", COMPANY.legalName], ["대표", COMPANY.ceo], ["사업자등록번호", COMPANY.bizNumber], ["설립일", COMPANY.foundingDate],
      ["주소", COMPANY.address.locality + " " + COMPANY.address.street], ["문의", COMPANY.phone + " · " + COMPANY.email],
    ].map(([label, value]) => <div key={label} className="border-b border-white/10 py-5 last:border-0 md:px-3"><dt className="text-sm text-slate-400">{label}</dt><dd className="mt-2 break-words">{value}</dd></div>)}</dl></Section>
    <Section title="착수 전에 확인할 담당 체계" description="프로젝트 제안 단계에서 담당 역할과 협업 방식을 확인합니다. 아래 항목을 기준으로 책임과 지원 범위를 계약에 반영합니다."><Agreement /></Section>
    <ContactCTA />
  </MarketingShell>
}
