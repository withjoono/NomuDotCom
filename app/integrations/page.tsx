import type { Metadata } from "next"
import Link from "next/link"
import Navigation from "@/components/navigation"

export const metadata: Metadata = {
  title: "ERP·레거시 연동",
  description:
    "더존·SAP 등 기존 ERP를 교체하지 않고 근태·급여 데이터를 주고받는 연동 설계. 배치 전송과 실시간 동기화, 표준 API가 없을 때의 미들웨어 구성까지 다룹니다.",
  alternates: { canonical: "/integrations" },
}

const platforms = [
  {
    name: "더존 계열",
    sub: "iCUBE · Smart A 등",
    accent: "text-blue-400",
    border: "hover:border-blue-500/50",
    character: "국내 법규와 회계·세무·인사가 맞물려 설계된 구조. 국내 중소·중견기업에서 가장 널리 쓰입니다.",
    pattern: "일 마감 또는 월 마감 시점 배치 전송",
    why: "부서별로 데이터가 나뉘어 운영되는 경우가 많아, 근태 기록을 건건이 실시간으로 밀어 넣기보다 마감 시점에 정해진 형식으로 모아 넘기는 방식이 안정적입니다.",
    watch: [
      "급여 마감 일정에 맞춘 전송 스케줄 설계",
      "사번·부서 코드 체계 매핑 테이블 선행 정리",
      "전송 실패 건 재처리와 중복 방지",
      "연말정산·4대보험 신고 자료 형식 확인",
    ],
  },
  {
    name: "SAP 계열",
    sub: "S/4HANA 등",
    accent: "text-purple-400",
    border: "hover:border-purple-500/50",
    character: "모듈 간 데이터가 유기적으로 물려 있는 구조. 글로벌 기준 프로세스를 따르는 대기업에서 주로 씁니다.",
    pattern: "실시간 양방향 동기화",
    why: "외부에서 데이터가 들어오는 즉시 관련 모듈 전반에 반영되어야 데이터 무결성이 유지됩니다. 초기 인터페이스 설계가 복잡한 대신, 자리를 잡으면 데이터 품질이 높습니다.",
    watch: [
      "인터페이스 규격과 인증 방식 사전 합의",
      "운영계 반영 전 개발·테스트 환경 확보",
      "동기화 실패 시 재시도와 정합성 검증 절차",
      "사내 SAP 담당 조직과의 승인 절차 일정",
    ],
  },
]

const legacy = [
  {
    step: "01",
    title: "인터페이스 현황 진단",
    desc: "쓰고 있는 시스템의 버전, 제공되는 API나 연동 규격, 접근 권한을 먼저 확인합니다. 여기서 대부분의 일정이 결정됩니다.",
  },
  {
    step: "02",
    title: "데이터 매핑 정의",
    desc: "사번·부서·직급·근무유형 코드가 양쪽에서 어떻게 다른지 대조표를 만듭니다. 이 작업을 건너뛰면 나중에 전부 되돌아옵니다.",
  },
  {
    step: "03",
    title: "중계 계층 설계",
    desc: "표준 API가 없는 노후 시스템이면 데이터 추출과 포맷 변환을 맡는 중계 서버를 따로 둡니다. 원 시스템을 건드리지 않는 것이 목적입니다.",
  },
  {
    step: "04",
    title: "정합성 검증",
    desc: "실제 데이터로 대사합니다. 인원수·시간 합계·금액 합계가 양쪽에서 일치하는지 확인한 뒤에 운영에 올립니다.",
  },
]

const costDrivers = [
  "연동 대상 시스템의 수와 버전",
  "표준 API 제공 여부 (없으면 중계 계층 추가)",
  "실시간 동기화인지 배치 전송인지",
  "양방향인지 단방향인지",
  "코드 체계 매핑의 복잡도",
  "운영계 반영 전 테스트 환경 제공 여부",
]

const payroll = [
  {
    title: "근태 → 급여 원천 데이터",
    desc: "확정된 근태가 급여 계산의 입력값이 됩니다. 수정이 생기면 어느 급여 회차에 반영되는지 추적할 수 있어야 합니다.",
  },
  {
    title: "프리랜서 3.3% 원천세 정산",
    desc: "거래처별 계약 내역을 관리하고 원천세를 반영한 실수령액을 지급 전에 확인합니다. 이체 파일까지 생성해 매월 반복되는 수작업을 없앱니다.",
  },
  {
    title: "급여 위탁사·세무 연동",
    desc: "위탁사로 넘길 자료를 자동 생성하고, 회신된 결과를 대사해 차이 나는 건만 띄웁니다.",
  },
  {
    title: "내려받기와 API를 모두 열기",
    desc: "연동이 아직 안 된 시스템도 남아 있기 마련입니다. 엑셀 내려받기 경로를 함께 두면 전환기에 업무가 멈추지 않습니다.",
  },
]

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <Navigation />

      <section className="relative overflow-hidden pt-36 pb-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute -top-[10%] -right-[5%] w-[40%] h-[40%]"
            style={{
              background:
                "radial-gradient(circle at center, rgba(168, 85, 247, 0.45) 0%, rgba(79, 70, 229, 0.3) 50%, rgba(0, 0, 0, 0) 80%)",
              filter: "blur(40px)",
            }}
          />
          <div
            className="absolute -bottom-[20%] -left-[10%] w-[35%] h-[35%]"
            style={{
              background: "radial-gradient(circle at center, rgba(56, 189, 248, 0.4) 0%, rgba(0, 0, 0, 0) 75%)",
              filter: "blur(40px)",
            }}
          />
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <p className="text-purple-400 mb-4 text-sm tracking-widest">ERP &amp; LEGACY INTEGRATION</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text max-w-3xl">
            쓰던 ERP는 그대로 두고 붙입니다
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl leading-relaxed mb-6">
            근태 앱 하나 때문에 수억 원을 들여 구축한 ERP를 교체할 이유는 없습니다. 필요한 것은 교체가 아니라
            데이터가 오가는 길입니다.
          </p>
          <p className="text-gray-400 max-w-3xl leading-relaxed mb-10">
            노무닷컴은 현장에서 수집한 근태를 기존 인사·급여 시스템으로 넘기고, 필요하면 인사 마스터를 받아오는
            인터페이스를 설계합니다. <span className="text-white">원 시스템은 건드리지 않는 것이 원칙입니다.</span>
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
          >
            연동 사전 진단 문의
          </Link>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20">
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-purple-400">플랫폼에 따라 방식이 갈립니다</h2>
          <p className="text-gray-400 mb-8 max-w-3xl">
            같은 근태 데이터라도 어느 시스템에 넘기느냐에 따라 설계가 달라집니다. 국내에서 가장 많이 만나는 두 갈래를
            정리했습니다.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {platforms.map((p) => (
              <div
                key={p.name}
                className={`bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 ${p.border} transition-all duration-300 flex flex-col`}
              >
                <div className="mb-5">
                  <h3 className={`text-2xl font-semibold ${p.accent}`}>{p.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{p.sub}</p>
                </div>
                <p className="text-gray-300 mb-5 leading-relaxed">{p.character}</p>
                <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-5">
                  <p className="text-xs text-gray-500 mb-1 tracking-wide">주로 쓰는 연동 방식</p>
                  <p className="text-white font-medium">{p.pattern}</p>
                </div>
                <p className="text-gray-400 text-sm mb-5 leading-relaxed">{p.why}</p>
                <div className="mt-auto pt-4 border-t border-white/10">
                  <p className="text-xs text-gray-500 mb-3 tracking-wide">설계 시 확인하는 것</p>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    {p.watch.map((w) => (
                      <li key={w}>• {w}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-6 max-w-3xl leading-relaxed">
            위 구분은 일반적인 운영 패턴입니다. 같은 제품이라도 버전과 사내 구축 방식에 따라 달라지므로, 실제 설계는 진단
            단계에서 확인한 환경을 기준으로 잡습니다.
          </p>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-cyan-400">표준 API가 없을 때</h2>
          <p className="text-gray-400 mb-8 max-w-3xl">
            오래된 시스템일수록 연동 규격이 없거나 문서가 남아 있지 않습니다. 이 경우 원 시스템을 손대는 대신 사이에
            중계 계층을 둡니다.
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {legacy.map((l) => (
              <div
                key={l.step}
                className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="text-3xl font-bold text-cyan-400/50 mb-3">{l.step}</div>
                <h3 className="text-lg font-semibold mb-2">{l.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{l.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-amber-400">연동비는 별도로 산정합니다</h2>
          <p className="text-gray-300 mb-6 max-w-3xl leading-relaxed">
            연동 개발비는 앱·시스템 개발 견적에 포함되지 않는 별도 항목입니다. 상대 시스템의 상태에 따라 편차가 크기
            때문에, 미리 확정된 금액을 제시하는 쪽이 오히려 나중에 분쟁을 만듭니다.
          </p>
          <p className="text-gray-400 mb-8 max-w-3xl leading-relaxed">
            그래서 노무닷컴은 <span className="text-white">진단을 먼저 하고 금액을 냅니다.</span> 아래 항목에 따라
            비용이 결정됩니다.
          </p>
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <p className="text-xs text-gray-500 mb-4 tracking-wide">비용을 결정하는 요소</p>
            <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3 text-gray-300">
              {costDrivers.map((c) => (
                <li key={c} className="text-sm">
                  • {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-green-400">급여·세무까지 이어지는 흐름</h2>
          <p className="text-gray-400 mb-8 max-w-3xl">
            근태는 데이터 파이프라인의 시작점입니다. 끝은 급여 이체와 세무 신고입니다.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {payroll.map((p) => (
              <div
                key={p.title}
                className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-green-500/50 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold mb-3 text-green-400">{p.title}</h3>
                <p className="text-gray-300 leading-relaxed text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-400 mt-8 max-w-3xl leading-relaxed">
            급여 계산 자체를 어떻게 설계하는지는{" "}
            <Link href="/compliance" className="text-blue-400 hover:text-blue-300 transition-colors">
              노동법 컴플라이언스
            </Link>
            에서, 근태를 어떤 방식으로 수집하는지는{" "}
            <Link href="/attendance-tech" className="text-blue-400 hover:text-blue-300 transition-colors">
              근태 인증 기술
            </Link>
            에서 다룹니다.
          </p>
        </section>

        <section className="text-center">
          <h2 className="text-3xl font-bold mb-6">쓰시는 시스템과 버전만 알려주세요</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            연동이 가능한지, 어떤 방식이 맞는지, 비용이 어디서 발생하는지 먼저 확인해 드립니다. 진단만 받고 끝내셔도
            됩니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
            >
              연동 사전 진단 문의
            </Link>
            <Link
              href="/estimate"
              className="inline-block border border-white/20 hover:border-white/50 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
            >
              AI 견적 상담
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
