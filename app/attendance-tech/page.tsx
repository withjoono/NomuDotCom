import type { Metadata } from "next"
import Link from "next/link"
import Navigation from "@/components/navigation"

export const metadata: Metadata = {
  title: "근태 인증 기술",
  description:
    "GPS·IP대역·NFC·비콘 인증 방식 비교와 위치 조작(가짜 GPS) 차단, 대리출퇴근 방지 설계. 제조·외근·사무·프랜차이즈 현장별로 맞는 근태 인증 조합을 설계합니다.",
  alternates: { canonical: "/attendance-tech" },
}

const methods = [
  {
    name: "GPS 위치 인증",
    accent: "text-blue-400",
    border: "hover:border-blue-500/50",
    fit: "외근직 · 건설 현장 · 다지점 방문",
    cost: "하드웨어 비용 없음",
    setup: "근무지 좌표와 허용 반경만 설정",
    how: "근무지 좌표를 찍고 허용 반경(예: 50m~500m)을 정하면 그 범위 안에서만 출퇴근 버튼이 열립니다. 범위를 벗어난 시도는 비정상 출근으로 기록하고 관리자에게 알립니다.",
    weak: "위치 조작 앱으로 좌표를 속이는 시도(핑어뷰징)가 가능합니다. 아래 차단 설계가 반드시 함께 들어가야 합니다.",
  },
  {
    name: "IP 대역 인증",
    accent: "text-cyan-400",
    border: "hover:border-cyan-500/50",
    fit: "사무직 · 본사 · 지사 · 물류센터",
    cost: "하드웨어 비용 없음",
    setup: "사업장별 고정 IP 등록",
    how: "사전에 등록한 사무실 Wi-Fi 망이나 지정 IP 대역에서만 기록이 됩니다. 본사·지사·센터를 각각 등록해 복수 근무지를 구분할 수 있습니다.",
    weak: "위치 권한을 요구하지 않아 사무직의 거부감이 적은 대신, 재택근무는 잡히지 않습니다. GPS와 묶어 써야 합니다.",
  },
  {
    name: "NFC 태그",
    accent: "text-indigo-400",
    border: "hover:border-indigo-500/50",
    fit: "제조 공장 · 물류센터 · 프랜차이즈 매장",
    cost: "태그 단가 낮음 · 배터리 불필요",
    setup: "출입구에 태그 부착 또는 태블릿 거치",
    how: "기존 사원증이나 교통카드를 정문 태블릿에 태그하거나, 스마트폰을 리더기로 써서 벽면 태그를 찍습니다. 기록이 몇 초 만에 끝나 현장의 거부감이 가장 적습니다.",
    weak: "남의 카드를 대신 찍어주는 대리 출퇴근이 생깁니다. 태그 순간 전면 카메라 검증을 함께 넣습니다.",
  },
  {
    name: "비콘 (BLE)",
    accent: "text-purple-400",
    border: "hover:border-purple-500/50",
    fit: "대형 사업장 · 구역별 근무 관리",
    cost: "비콘 단말 설치 필요",
    setup: "구역마다 비콘 배치 후 신호 매핑",
    how: "특정 구역에 들어서면 스마트폰이 비콘 신호를 감지해 별도 조작 없이 출퇴근이 기록됩니다. 직원이 버튼을 누를 필요가 없습니다.",
    weak: "단말 설치와 배터리 관리가 필요하고, 신호 반사·간섭 때문에 구역 경계 설계를 현장에서 잡아야 합니다.",
  },
]

const abuse = [
  {
    title: "위치 조작 앱 탐지",
    desc: "좌표만 받아 적는 근태 앱은 가짜 GPS 앱 앞에서 무력합니다. 위치 조작 앱의 백그라운드 실행을 탐지해 기록을 막고, 관리자 로그에 시도 자체를 남기는 구조로 만듭니다.",
    points: ["모의 위치(mock location) 플래그 검사", "알려진 위치 조작 앱 실행 탐지", "차단 시 시도 이력 기록", "반복 시도 계정 관리자 알림"],
  },
  {
    title: "대리 출퇴근 차단",
    desc: "NFC 방식에서 가장 많이 나오는 문제입니다. 카드를 태그하는 순간 태블릿 전면 카메라가 자동으로 얼굴을 촬영해 관리자 화면에 기록과 함께 붙입니다. 사람이 눈으로 확인할 수 있으면 시도 자체가 줄어듭니다.",
    points: ["태그 시점 자동 촬영", "기록과 사진을 한 화면에서 대조", "촬영 사실 사전 고지 및 동의 절차", "보관 기간·접근 권한 분리"],
  },
  {
    title: "기기 단위 통제",
    desc: "한 사람이 여러 기기로, 혹은 한 기기로 여러 사람이 찍는 경우를 막습니다. 기기 식별자를 계정에 묶고, 변경 시 승인 절차를 거치게 합니다.",
    points: ["계정-기기 1:1 바인딩", "기기 변경 승인 요청", "동일 기기 다계정 사용 탐지", "루팅·탈옥 단말 경고"],
  },
]

const scenarios = [
  {
    place: "제조 공장 · 물류센터",
    combo: "NFC + 카메라 검증",
    why: "교대 인원이 정해진 시각에 몰립니다. 스마트폰을 꺼내지 않아도 되는 태그 방식이 줄을 만들지 않고, 대리 출퇴근만 카메라로 막으면 됩니다.",
  },
  {
    place: "외근 · 건설 현장",
    combo: "GPS + 조작 탐지",
    why: "근무지가 매번 바뀌고 고정 설비를 둘 수 없습니다. 현장 좌표를 그때그때 등록하는 방식이 맞고, 조작 차단이 없으면 기록의 신뢰가 무너집니다.",
  },
  {
    place: "사무직 · 재택 병행",
    combo: "IP + GPS 자동 전환",
    why: "사무실에서는 IP로 조용히 처리하고, 등록된 IP가 아니면 자동으로 GPS 인증으로 넘어갑니다. 직원이 오늘 어디서 일하는지 고르지 않아도 됩니다.",
  },
  {
    place: "프랜차이즈 · 다지점",
    combo: "NFC + 지점별 권한",
    why: "지점마다 점장이 자기 인원만 보고, 본사는 전체를 봅니다. 인증 방식보다 권한 설계가 더 중요한 경우입니다.",
  },
]

const pipeline = [
  { step: "01", title: "기록 수집", desc: "사용자·일시·근무지·인증 방식이 한 건의 기록으로 남습니다. 어떤 방식으로 인증했는지도 함께 저장해야 나중에 다툼이 없습니다." },
  { step: "02", title: "타임라인 정리", desc: "하루 단위 타임라인으로 펼쳐 지각·조퇴·외출·연장·야간을 자동 분류합니다. 관리자는 이상한 줄만 보면 됩니다." },
  { step: "03", title: "한도 판정", desc: "휴가·지각을 제외한 실근로시간을 주 단위로 누적해 연장근로 한도 초과 여부를 판정합니다." },
  { step: "04", title: "사전 경보", desc: "한도에 임박하면 월말 집계가 아니라 그 주에 관리자와 근로자 양쪽으로 알립니다." },
  { step: "05", title: "정산 연동", desc: "확정된 근태가 급여 계산의 원천 데이터가 됩니다. 엑셀 내려받기와 API 연동을 모두 열어 둡니다." },
]

export default function AttendanceTechPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <Navigation />

      <section className="relative overflow-hidden pt-36 pb-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%]"
            style={{
              background:
                "radial-gradient(circle at center, rgba(56, 189, 248, 0.55) 0%, rgba(79, 70, 229, 0.35) 50%, rgba(0, 0, 0, 0) 80%)",
              filter: "blur(40px)",
            }}
          />
          <div
            className="absolute -bottom-[20%] -left-[10%] w-[35%] h-[35%]"
            style={{
              background:
                "radial-gradient(circle at center, rgba(99, 102, 241, 0.5) 0%, rgba(0, 0, 0, 0) 75%)",
              filter: "blur(40px)",
            }}
          />
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <p className="text-blue-400 mb-4 text-sm tracking-widest">ATTENDANCE AUTHENTICATION</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text max-w-3xl">
            근태 인증은 현장마다 답이 다릅니다
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl leading-relaxed mb-6">
            공장과 외근 현장과 재택 사무직에 같은 방식을 밀어 넣으면 반드시 어딘가에서 무너집니다. 노무닷컴은 현장 구성을
            먼저 보고 GPS·IP·NFC·비콘을 조합해 설계합니다.
          </p>
          <p className="text-gray-400 max-w-3xl leading-relaxed mb-10">
            그리고 인증 방식보다 중요한 것이 하나 더 있습니다. <span className="text-white">기록을 속일 수 있으면 그 기록은
            증빙이 되지 않습니다.</span> 조작 차단 설계를 처음부터 함께 넣는 이유입니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/estimate"
              className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
            >
              우리 현장 조합 진단받기
            </Link>
            <Link
              href="/case-studies"
              className="inline-block border border-white/20 hover:border-white/50 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
            >
              구축 사례 보기
            </Link>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20">
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-blue-400">네 가지 인증 방식</h2>
          <p className="text-gray-400 mb-8 max-w-3xl">
            우열이 아니라 적합의 문제입니다. 각 방식의 약점을 먼저 알고 고르는 것이 중요합니다.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {methods.map((m) => (
              <div
                key={m.name}
                className={`bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 ${m.border} transition-all duration-300 flex flex-col`}
              >
                <h3 className={`text-2xl font-semibold mb-5 ${m.accent}`}>{m.name}</h3>
                <dl className="grid grid-cols-[68px_1fr] gap-x-4 gap-y-2 mb-5 text-sm">
                  <dt className="text-gray-500">적합 현장</dt>
                  <dd className="text-gray-300">{m.fit}</dd>
                  <dt className="text-gray-500">도입 비용</dt>
                  <dd className="text-gray-300">{m.cost}</dd>
                  <dt className="text-gray-500">설치</dt>
                  <dd className="text-gray-300">{m.setup}</dd>
                </dl>
                <p className="text-gray-300 mb-5 leading-relaxed">{m.how}</p>
                <div className="mt-auto pt-4 border-t border-white/10">
                  <p className="text-xs text-amber-400/80 mb-1 tracking-wide">약점</p>
                  <p className="text-sm text-gray-400 leading-relaxed">{m.weak}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-amber-400">기록을 속이지 못하게 만드는 설계</h2>
          <p className="text-gray-400 mb-8 max-w-3xl">
            근태 기록은 수당 계산과 근로시간 증빙의 원천입니다. 속일 수 있는 기록은 분쟁에서 아무 역할도 하지 못합니다.
            아래 세 가지는 기능이 아니라 전제로 넣습니다.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {abuse.map((a) => (
              <div
                key={a.title}
                className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold mb-3 text-amber-400">{a.title}</h3>
                <p className="text-gray-300 mb-5 leading-relaxed text-sm">{a.desc}</p>
                <ul className="space-y-2 text-gray-400 text-sm">
                  {a.points.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-6 max-w-3xl leading-relaxed">
            얼굴 촬영은 개인정보에 해당합니다. 촬영 사실을 사전에 알리고 동의를 받는 절차, 보관 기간, 열람 권한 분리까지
            함께 설계해야 합니다. 기능만 켜두면 그 자체가 새로운 리스크가 됩니다.
          </p>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-cyan-400">현장별 추천 조합</h2>
          <p className="text-gray-400 mb-8 max-w-3xl">
            한 회사 안에 여러 현장이 섞여 있는 경우가 대부분입니다. 조직별로 다른 조합을 쓰되 하나의 시스템에서
            관리되도록 만듭니다.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {scenarios.map((s) => (
              <div
                key={s.place}
                className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="flex items-baseline justify-between gap-4 mb-3 flex-wrap">
                  <h3 className="text-xl font-semibold">{s.place}</h3>
                  <span className="text-sm bg-cyan-500/15 text-cyan-300 px-3 py-1 rounded-full whitespace-nowrap">
                    {s.combo}
                  </span>
                </div>
                <p className="text-gray-300 leading-relaxed text-sm">{s.why}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-green-400">기록에서 급여까지</h2>
          <p className="text-gray-400 mb-8 max-w-3xl">
            찍는 것으로 끝나면 관리 부담만 늘어납니다. 수집된 기록이 판정과 정산까지 이어져야 시스템을 도입한 값을 합니다.
          </p>
          <div className="grid md:grid-cols-5 gap-6">
            {pipeline.map((p) => (
              <div
                key={p.step}
                className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-green-500/50 transition-all duration-300"
              >
                <div className="text-3xl font-bold text-green-400/50 mb-3">{p.step}</div>
                <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-400 mt-8 max-w-3xl leading-relaxed">
            한도 판정과 사전 경보를 어떻게 설계하는지는{" "}
            <Link href="/compliance" className="text-blue-400 hover:text-blue-300 transition-colors">
              노동법 컴플라이언스
            </Link>
            에서, 급여·ERP로 넘기는 방법은{" "}
            <Link href="/integrations" className="text-blue-400 hover:text-blue-300 transition-colors">
              ERP·레거시 연동
            </Link>
            에서 이어집니다.
          </p>
        </section>

        <section className="text-center">
          <h2 className="text-3xl font-bold mb-6">현장 구성만 알려주시면 조합을 잡아 드립니다</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            사업장 수, 근무 형태, 교대제 여부만 있으면 됩니다. 어떤 인증을 어디에 쓰고 비용이 어디서 발생하는지 정리해
            드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/estimate"
              className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
            >
              AI 견적 상담
            </Link>
            <Link
              href="/contact"
              className="inline-block border border-white/20 hover:border-white/50 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
            >
              담당자와 상담하기
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
