import { Check, ArrowDown, FileCheck2, SlidersHorizontal, ShieldCheck } from "lucide-react"
/** Illustrative interface, not a live product or customer result. */
export function WorkflowPreview() {
 return <figure className="studio-preview" aria-label="근태 검토 업무 화면 설계 예시. 모든 수치는 가상 데이터입니다.">
  <div className="studio-preview-top"><span className="studio-preview-brand"><span>N</span> NOMU WORKSPACE</span><span className="studio-preview-label">설계 예시 · 가상 데이터</span></div>
  <div className="studio-preview-content"><div className="studio-preview-heading"><div><span>ATTENDANCE REVIEW</span><h2>기록에서, 검토까지.</h2></div><SlidersHorizontal size={19}/></div>
   <div className="studio-preview-summary"><div><span>검토 대상 기록</span><strong>24<small>건</small></strong></div><div><span>확인 완료</span><strong>21<small>건</small></strong></div><div><span>담당자 확인</span><strong className="studio-blue">03<small>건</small></strong></div></div>
   <div className="studio-preview-table"><div className="studio-preview-row studio-preview-table-head"><span>근무 유형</span><span>확인 항목</span><span>상태</span></div>{[
    ["사무 근무","출퇴근 기록","확인 완료"],["유연 근무","근무제 적용 기준","검토 필요"],["현장 근무","현장 관리자 승인","확인 완료"],
   ].map(([type,item,state])=><div className="studio-preview-row" key={type}><span>{type}</span><span>{item}</span><span className={state==="검토 필요"?"studio-status-review":"studio-status-done"}>{state==="확인 완료"&&<Check size={11}/>} {state}</span></div>)}</div>
   <div className="studio-review-note"><ShieldCheck size={20}/><div><strong>결과만큼 중요한 판단의 근거</strong><p>적용 규정과 변경 이력을 함께 확인하도록 설계합니다.</p></div></div>
  </div><figcaption className="studio-preview-flow"><span><Check size={13}/> 기록 수집</span><ArrowDown size={12} className="-rotate-90"/><span><FileCheck2 size={13}/> 기준 대조</span><ArrowDown size={12} className="-rotate-90"/><span>담당자 검토</span></figcaption>
 </figure>
}
