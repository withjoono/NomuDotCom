import type { Metadata } from "next"
import { MarketingShell, Hero, Section, Agreement, ContactCTA } from "@/components/marketing"
import { DELIVERY_STEPS } from "@/lib/services"
export const metadata: Metadata = { title: "개발 절차·운영 전환", description: "업무 정리, 프로토타입, 개발, 검수, 인수인계와 운영 지원의 단계별 확인 사항을 안내합니다.", alternates: { canonical: "/how-we-work-page" } }
export default function ProcessPage() {
  return <MarketingShell>
    <Hero eyebrow="개발 절차" title="진행 상황과 완료 기준이 보이는 개발." description="기획서가 준비되지 않아도 시작할 수 있습니다. 업무를 함께 정리하고, 핵심 화면과 동작을 확인한 뒤 개발 범위와 일정을 확정합니다." />
    <Section title="단계마다 확인할 결과물이 있습니다" description="일정은 기능 수, 자료 준비, 연동 가능 여부와 검수 범위에 따라 달라집니다. 프로토타입의 범위와 제공 시점도 착수 전에 합의합니다.">
      <ol className="space-y-4">{DELIVERY_STEPS.map((step, index) => <li key={step.title} className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-6 md:grid-cols-[60px_1fr]"><span className="text-2xl font-medium text-blue-300">0{index + 1}</span><div><h3 className="text-xl font-semibold">{step.title}</h3><p className="mt-3 leading-7 text-slate-300">{step.text}</p><p className="mt-4 text-sm text-blue-200">확인 자료 · {step.output}</p></div></li>)}</ol>
    </Section>
    <Section title="인수인계 이후까지 범위를 정합니다" description="단계별 결제 조건과 지급 시점도 계약에서 합의합니다. 기능의 완료 기준과 운영 지원 범위를 함께 확인해 주세요."><Agreement /></Section>
    <ContactCTA />
  </MarketingShell>
}
