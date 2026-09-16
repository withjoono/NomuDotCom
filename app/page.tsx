import Link from "next/link"
import { ArrowUpRight, Fingerprint, Scale, Workflow, ArrowRight } from "lucide-react"
import { MarketingShell, ContactCTA } from "@/components/marketing"
import { WorkflowPreview } from "@/components/workflow-preview"
const solutions = [
 { n:"01", icon:Fingerprint, title:"근태 인증 기술", text:"일하는 장소와 방식이 달라도, 기록의 기준은 명확하게. 현장에 맞는 인증과 승인 흐름을 설계합니다.", tags:"출퇴근 인증 · 근무시간 · 예외 처리", href:"/attendance-tech" },
 { n:"02", icon:Scale, title:"노동법 컴플라이언스", text:"규정과 실제 업무 사이의 간격을 줄입니다. 검토에 필요한 근거와 변경 이력을 함께 남깁니다.", tags:"급여 산출 근거 · 계약 · 검토 이력", href:"/compliance" },
 { n:"03", icon:Workflow, title:"ERP·레거시 연동", text:"지금 쓰는 시스템에서 다음 단계로. 데이터 구조와 연동 조건을 확인하고 필요한 업무를 연결합니다.", tags:"데이터 매핑 · 동기화 · 오류 관리", href:"/integrations" },
]
export default function MainPage() {
 return <MarketingShell>
  <section className="studio-home-hero"><div className="studio-wrap studio-hero-grid"><div className="studio-hero-copy">
   <p className="studio-eyebrow"><span className="studio-dot" /> LABOR DOMAIN. SOFTWARE DESIGN.</p>
   <h1>복잡한 노무 업무를,<br/><span>명확하게 작동하는</span><br/>소프트웨어로.</h1>
   <p className="studio-lead">인사·근태·급여부터 노동법 검토와 ERP 연동까지.<br className="hidden md:block"/> 업무의 기준을 이해하고, 기업에 맞는 시스템을 만듭니다.</p>
   <div className="studio-actions"><Link href="/contact" className="studio-button">프로젝트 상담 <ArrowUpRight size={18}/></Link><Link href="/case-studies" className="studio-text-link">개발 가능 영역 보기 <ArrowRight size={17}/></Link></div>
   <p className="studio-hero-note">기업 인사팀 · 노무법인을 위한 맞춤 개발</p>
  </div><WorkflowPreview/></div><div className="studio-wrap studio-hero-bottom"><span>업무의 맥락부터 운영의 다음 단계까지.</span><span>01 — DISCOVER NOMUDOTCOM <span aria-hidden="true">↓</span></span></div></section>
  <section className="studio-wrap studio-section"><div className="studio-section-heading"><div><p className="studio-eyebrow">WHAT WE DESIGN</p><h2>업무는 이어져 있습니다.<br/>시스템도 그래야 합니다.</h2></div><p>기록을 모으는 일에서 끝나지 않도록.<br/>검토하고, 결정하고, 다음 업무로 이어지는<br/>세 가지 개발 영역을 소개합니다.</p></div>
   <div className="studio-solution-grid">{solutions.map(s=><Link className="studio-solution" href={s.href} key={s.n}><div className="studio-solution-top"><s.icon size={27} strokeWidth={1.4}/><span>{s.n}</span></div><h3>{s.title}</h3><p>{s.text}</p><div className="studio-solution-bottom"><span>{s.tags}</span><ArrowUpRight size={21}/></div></Link>)}</div>
  </section>
  <section className="studio-feature-band"><div className="studio-wrap studio-feature-grid studio-section"><div><p className="studio-eyebrow">DESIGNED AROUND YOUR WORK</p><h2>좋은 시스템은<br/>예외를 놓치지 않습니다.</h2><p className="studio-body-copy">같은 출퇴근 기록도 근무제와 승인 기준에 따라 다르게 처리됩니다. 화면을 만들기 전에 업무의 조건과 담당자의 판단 지점을 먼저 정리합니다.</p><Link href="/our-advantages" className="studio-text-link">우리의 설계 방식 <ArrowUpRight size={18}/></Link></div><div className="studio-principles">{[
   ["01","기준을 먼저 정의합니다","근무 유형, 사내 규정, 예외 상황을 기능의 조건으로 구체화합니다."],
   ["02","판단의 근거를 남깁니다","계산 결과뿐 아니라 입력값·적용 기준·담당자의 검토 이력을 함께 설계합니다."],
   ["03","기존 업무와 연결합니다","권한, 데이터 이전, 외부 연동과 운영 인계까지 개발 범위에 담습니다."],
  ].map(([n,title,text])=><div key={n}><span>{n}</span><article><h3>{title}</h3><p>{text}</p></article></div>)}</div></div></section>
  <section className="studio-wrap studio-section"><div className="studio-section-heading"><div><p className="studio-eyebrow">FROM BRIEF TO HANDOVER</p><h2>불확실한 생각을<br/>확인할 수 있는 결과로.</h2></div><Link href="/how-we-work-page" className="studio-text-link">작업 방식 자세히 <ArrowUpRight size={18}/></Link></div><div className="studio-process">{[
   ["01","업무 정리","사용자·자료·예외 상황을 확인하고 개발 범위와 우선순위를 정합니다.","기능 목록 · 범위 합의"],
   ["02","화면 설계","핵심 화면과 승인 흐름을 함께 확인하며 기대를 맞춥니다.","화면안 · 검토 의견"],
   ["03","개발·검수","합의한 기능을 구현하고 실제 업무 시나리오로 검증합니다.","확인 화면 · 검수 결과"],
   ["04","운영 인계","데이터 이전, 문서와 계정 인계, 지원 범위를 확인합니다.","운영 안내 · 인계 목록"],
  ].map(([n,title,text,output])=><article key={n}><span className="studio-process-number">{n}</span><h3>{title}</h3><p>{text}</p><small>{output}</small></article>)}</div></section>
  <ContactCTA/>
 </MarketingShell>
}
