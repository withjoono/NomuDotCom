import type { Metadata } from "next"
import { MarketingShell, Hero, Section, Agreement, ContactCTA } from "@/components/marketing"
import { COMPANY } from "@/lib/site"
import { WorkflowPreview } from "@/components/workflow-preview"
export const metadata: Metadata = { title:"우리의 강점 · 업무를 이해하는 설계", description:"업무 기준과 예외 처리, 검토 이력, 운영 인계까지. 노무닷컴의 소프트웨어 설계 방식과 협업 기준을 소개합니다.", alternates:{canonical:"/our-advantages"} }
export default function CompanyPage() {
 return <MarketingShell>
  <Hero eyebrow="OUR APPROACH · 우리의 강점" title="업무를 이해하는 깊이가, 시스템의 차이를 만듭니다." description="인사·노무 업무에는 숫자만으로 설명되지 않는 조건이 있습니다. 규정과 예외, 담당자의 판단을 이해하는 것부터 개발을 시작합니다."/>
  <section className="studio-wrap studio-section studio-feature-grid"><div><p className="studio-eyebrow">BEYOND THE SCREEN</p><h2>화면 뒤의 업무까지<br/>함께 설계합니다.</h2><p className="studio-body-copy">누가 기록을 입력하고, 어떤 기준으로 검토하며, 언제 승인이 필요한지. 기능의 개수보다 실제 업무가 이어지는 방식을 먼저 확인합니다.</p><p className="studio-example-note">옆 화면은 설계 방향을 설명하기 위한 예시입니다.<br/>고객 구축 사례나 운영 중인 제품 화면이 아닙니다.</p></div><WorkflowPreview/></section>
  <section className="studio-feature-band"><div className="studio-wrap studio-section"><p className="studio-eyebrow">THREE DESIGN PRINCIPLES</p><h2>함께 일할 때,<br/>분명하게 만드는 세 가지.</h2><div className="studio-approach-list">{[
   {n:"01",title:"예외도 기능의 일부로",text:"근무제, 사내 규정, 승인 조건이 다르면 같은 데이터도 처리 방식이 달라집니다. 정상 흐름과 예외 상황을 함께 정의합니다.",example:"설계 항목 예시",items:["근무 유형별 적용 조건","누락·정정 기록의 처리 흐름","담당자 확인이 필요한 경계 조건"]},
   {n:"02",title:"판단할 수 있는 근거",text:"자동화된 결과를 담당자가 확인할 수 있어야 합니다. 입력 자료와 적용 기준, 수정 내역을 함께 조회하도록 설계합니다.",example:"검토 화면 예시",items:["계산에 사용한 입력값과 기준","수정 전후의 변경 내용","검토 담당자와 처리 상태"]},
   {n:"03",title:"운영까지 이어지는 개발",text:"개발 완료 이후의 책임도 미리 정합니다. 계정, 데이터, 문서의 인계 범위와 유지보수 조건을 계약 단계에서 확인합니다.",example:"인계 항목 예시",items:["소스코드·계정·운영 문서","데이터 이전과 검수 조건","하자보수와 추가 개발의 구분"]},
  ].map(p=><article className="studio-approach-row" key={p.n}><span className="studio-process-number">{p.n}</span><div><h3>{p.title}</h3><p>{p.text}</p></div><div className="studio-example-box"><span>{p.example}</span><ul>{p.items.map(i=><li key={i}>{i}</li>)}</ul></div></article>)}</div></div></section>
  <Section title="협업의 기준도 미리 정합니다." description="담당 역할부터 검수와 지원 범위까지. 프로젝트 제안 단계에서 확인하고 계약에 반영할 항목입니다."><Agreement/></Section>
  <Section title="노무닷컴을 운영하는 회사"><dl className="studio-company">{[["법인명",COMPANY.legalName],["대표",COMPANY.ceo],["사업자등록번호",COMPANY.bizNumber],["설립일",COMPANY.foundingDate],["주소",COMPANY.address.locality+" "+COMPANY.address.street],["문의",COMPANY.phone+" · "+COMPANY.email]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></Section>
  <ContactCTA/>
 </MarketingShell>
}
