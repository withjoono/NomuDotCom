import type { Metadata } from "next"
import { MarketingShell, Hero, Section, Card, ContactCTA } from "@/components/marketing"
export const metadata: Metadata = { title: "소프트웨어 설계 방식", description: "업무 화면, 데이터, 연동, 권한과 운영 전환을 고려하는 노무 소프트웨어 설계 방식을 소개합니다.", alternates: { canonical: "/software-tech-stack" } }
export default function SoftwareTechPage() {
  return <MarketingShell><Hero eyebrow="소프트웨어 설계 방식" title="현재 업무와 운영 환경에 맞춰 선택합니다." description="기존 시스템과 고객의 운영 환경, 데이터 규모와 담당자의 사용 방식을 확인한 뒤 기술 구성을 제안합니다." />
    <Section title="설계 단계에서 확인할 항목"><div className="grid gap-5 md:grid-cols-2">
      <Card title="사용자와 화면"><p>근로자·관리자·담당자별로 필요한 기능을 구분합니다. 모바일 사용 여부와 승인 흐름, 오류 안내를 화면 설계에 반영합니다.</p></Card>
      <Card title="데이터와 연동"><p>원본 자료의 형식과 품질, 외부 시스템의 이용 권한을 확인합니다. 이전과 동기화 범위, 중복·오류 처리 기준을 정합니다.</p></Card>
      <Card title="권한과 변경 이력"><p>누가 어떤 정보를 보고 바꿀 수 있는지 정합니다. 필요한 접근 이력, 승인 기록과 보관 기간을 개발 범위에 반영합니다.</p></Card>
      <Card title="배포와 운영"><p>운영 계정의 소유자, 배포 방식, 백업과 복구 책임을 확인합니다. 운영 비용과 인수인계할 자료도 사전에 협의합니다.</p></Card>
    </div></Section>
    <Section title="노무닷컴 사이트의 기술 구성" description="현재 이 사이트에 적용된 구성입니다. 고객 프로젝트는 요구사항에 맞춰 별도로 선택합니다."><Card title="Next.js · TypeScript · Firebase App Hosting"><p>웹 화면과 API를 함께 운영하고, 문의 접수에는 Firestore를 사용하도록 구성했습니다. 별도 백엔드 서버 없이 App Hosting에서 실행하는 구조입니다.</p></Card></Section>
    <ContactCTA /></MarketingShell>
}
