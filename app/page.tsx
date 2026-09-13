import Link from "next/link"
import { Action, MarketingShell, Section, Card, ServiceCards, ContactCTA } from "@/components/marketing"
import { DELIVERY_STEPS } from "@/lib/services"

export default function HomePage() {
  return <MarketingShell>
    <section className="relative overflow-hidden border-b border-white/10 px-5 pb-16 pt-32 md:pb-24 md:pt-44">
      <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div><p className="mb-6 text-sm font-medium tracking-widest text-blue-300">인사·노무 분야 맞춤 소프트웨어 개발</p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl md:leading-tight">복잡한 노무 업무를,<br /><span className="text-blue-300">운영 가능한 시스템으로.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">기업 인사팀과 노무법인을 위한 인사·근태·급여·노동법 AI 개발. 업무 정리부터 화면 설계, 개발과 운영 전환까지 함께합니다.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Action href="/contact">프로젝트 상담하기</Action><Action href="/case-studies" secondary>개발 가능 영역 보기</Action></div>
          <p className="mt-5 text-sm text-slate-400">기획서 없이 시작 가능 · 범위 협의 후 견적 · 단계별 검수</p>
        </div>
        <aside className="rounded-3xl border border-white/15 bg-[#101725] p-7 shadow-2xl md:p-9" aria-label="개발할 업무 흐름 예시">
          <div className="flex items-center justify-between border-b border-white/10 pb-5"><span className="font-semibold">업무를 연결하는 설계</span><span className="rounded-full bg-blue-400/10 px-3 py-1 text-xs text-blue-200">흐름 예시</span></div>
          <ol className="mt-7 space-y-5">{[
            ["01", "입력", "인사 정보 · 근태 기록 · 사내 규정"],
            ["02", "처리", "계산 규칙 · 승인 단계 · 담당자 검토"],
            ["03", "활용", "급여 자료 · 계약 문서 · 관리 대시보드"],
          ].map(([number, title, description]) => <li key={number} className="flex gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-300/20 text-sm text-blue-300">{number}</span><div><p className="font-medium">{title}</p><p className="mt-1 text-sm leading-6 text-slate-400">{description}</p></div></li>)}</ol>
          <p className="mt-7 border-t border-white/10 pt-5 text-xs leading-6 text-slate-400">회사마다 다른 규정과 승인 절차를 먼저 확인해 필요한 기능부터 설계합니다.</p>
        </aside>
      </div>
    </section>
    <Section title="어떤 업무를 바꾸고 싶으신가요?" description="같은 인사 시스템이라도 사용자의 역할에 따라 필요한 기능은 달라집니다.">
      <div className="grid gap-5 md:grid-cols-3">
        <Card title="기업 인사팀" label="인사 · 근태 · 급여"><p>엑셀과 여러 시스템에 나뉜 자료를 모으고, 반복 입력과 승인 업무를 정리하고 싶을 때.</p></Card>
        <Card title="노무법인" label="상담 · 문서 · 고객 관리"><p>상담 접수, 자료 정리, 문서 초안 작성과 담당자 검토를 하나의 흐름으로 연결하고 싶을 때.</p></Card>
        <Card title="HR 서비스 운영사" label="연동 · 기능 확장"><p>이미 운영 중인 제품에 노무 기능이나 AI 검색을 더하고, 기존 데이터와 연결하고 싶을 때.</p></Card>
      </div>
    </Section>
    <Section title="필요한 범위를 골라 개발합니다" description="아래는 맞춤 개발을 제안하는 영역입니다. 기성 솔루션의 즉시 도입이나 고객 납품 실적을 뜻하지 않습니다.">
      <ServiceCards ids={["hr", "payroll", "chat"]} />
      <Link className="mt-7 inline-block text-blue-300 underline underline-offset-4" href="/software-services">전체 개발 서비스와 도입 방식 보기 →</Link>
    </Section>
    <Section title="노동법 AI 서비스를 살펴보세요" description="외부 서비스 노무톡을 통해 노동법 AI 상담의 사용 흐름을 살펴볼 수 있습니다.">
      <div className="grid gap-6 rounded-2xl border border-white/10 bg-gradient-to-r from-blue-950/40 to-transparent p-7 md:grid-cols-[1fr_auto] md:items-center">
        <div><p className="text-xs text-blue-300">별도 외부 서비스</p><h3 className="mt-3 text-2xl font-semibold">노무톡</h3><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">외부 서비스의 이용 조건과 제공 기능은 해당 사이트에서 확인해 주세요. 기업용 맞춤 개발의 기능과 비용은 별도로 협의합니다.</p></div>
        <a href="https://nomutalk.web.app" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-white/25 px-6 py-3 text-sm hover:bg-white/10">노무톡 열기 ↗<span className="sr-only"> (새 탭)</span></a>
      </div>
    </Section>
    <Section title="작게 확인하고, 합의한 범위로 완성합니다" description="개발 일정은 기능과 연동 조건에 따라 산정합니다. 중간 확인과 검수 기준을 먼저 정해 기대의 차이를 줄입니다.">
      <ol className="grid gap-4 md:grid-cols-5">{DELIVERY_STEPS.map((step, index) => <li key={step.title} className="border-t border-blue-300/30 pt-5"><p className="text-sm text-blue-300">0{index + 1}</p><h3 className="mt-3 font-semibold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{step.output}</p></li>)}</ol>
      <Link href="/how-we-work-page" className="mt-7 inline-block text-blue-300 underline underline-offset-4">개발 절차와 인수인계 기준 →</Link>
    </Section>
    <ContactCTA />
  </MarketingShell>
}
