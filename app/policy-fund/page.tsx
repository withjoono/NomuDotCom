import type { Metadata } from "next"
import Link from "next/link"
import Navigation from "@/components/navigation"

export const metadata: Metadata = {
  title: "정부 지원사업 활용",
  description:
    "인사노무 시스템 구축에 활용할 수 있는 정부·지자체 지원사업 안내. 사업 유형과 준비 순서, 개발사가 맡는 기술 문서 작성 범위를 정리했습니다.",
  alternates: { canonical: "/policy-fund" },
}

const programs = [
  {
    name: "스마트 제조혁신 지원사업",
    who: "제조업 중소·중견기업",
    accent: "text-blue-400",
    border: "hover:border-blue-500/50",
    desc: "생산 설비 연동뿐 아니라 MES·ERP와 맞물리는 현장 근로자 근태관리, 제조 데이터 분석 과제도 범위에 들어갑니다. 신규 구축과 고도화로 나뉘고, 과제 유형에 따라 지원 규모가 다릅니다.",
    fits: ["공장 근태·출입 관리 시스템", "생산 데이터와 인력 데이터 연계", "MES·ERP 연동 과제"],
    link: "https://www.mss.go.kr/site/smba/ex/bbs/List.do?cbIdx=310",
    linkLabel: "중소벤처기업부 공고 게시판",
  },
  {
    name: "지자체·테크노파크 지원",
    who: "관내 제조 중소기업",
    accent: "text-cyan-400",
    border: "hover:border-cyan-500/50",
    desc: "중앙정부 예산과 별도로 시·도가 지방비를 얹어 지원하는 경우가 많습니다. 기초 단계 도입이나 컨설팅 중심 과제가 있어, 규모가 작은 사업장도 진입할 수 있습니다.",
    fits: ["첫 시스템 도입", "제조 DX 컨설팅 연계", "지역 특화 과제"],
    link: "https://www.bizinfo.go.kr",
    linkLabel: "기업마당 (지원사업 통합 검색)",
  },
  {
    name: "소상공인·영세사업장 지원",
    who: "소규모 사업장",
    accent: "text-green-400",
    border: "hover:border-green-500/50",
    desc: "인사노무 관리 체계를 처음 갖추는 소규모 사업장을 대상으로 한 지원이 별도로 있습니다. 대형 구축보다는 기초 도입과 구독형 서비스 비용을 덜어주는 성격입니다.",
    fits: ["근태·급여 기초 관리", "노무 관리 체계 정비", "구독형 도입 비용 보조"],
    link: "https://www.bizinfo.go.kr",
    linkLabel: "기업마당 (지원사업 통합 검색)",
  },
]

const timeline = [
  {
    step: "01",
    title: "공고 확인",
    when: "연초~연중",
    desc: "사업마다 공고 시기가 다릅니다. 대부분 연초에 통합 공고가 나오고 이후 분기별로 추가 모집이 열립니다.",
  },
  {
    step: "02",
    title: "과제 범위 확정",
    when: "공고 전~직후",
    desc: "무엇을 만들지가 정해져 있어야 사업계획서를 쓸 수 있습니다. 이 단계에서 개발사가 필요합니다.",
  },
  {
    step: "03",
    title: "신청서 작성",
    when: "공고 후 3~4주",
    desc: "기능 범위, 도입 효과, 원가 산정이 들어갑니다. 기술 파트는 개발사가 작성을 돕습니다.",
  },
  {
    step: "04",
    title: "선정·협약",
    when: "신청 마감 후",
    desc: "평가와 선정을 거쳐 협약을 맺습니다. 이때 확정된 범위가 곧 구축 범위가 됩니다.",
  },
  {
    step: "05",
    title: "구축·정산",
    when: "협약 후",
    desc: "정해진 기간 안에 구축을 마치고 증빙을 갖춰 정산합니다. 일정 관리가 곧 성패입니다.",
  },
]

const ourPart = [
  {
    title: "기능 범위 정리",
    desc: "막연한 아이디어 상태로는 신청서를 쓸 수 없습니다. 어떤 기능을 만들지 명세 수준으로 정리해 드립니다.",
  },
  {
    title: "원가 산정 근거",
    desc: "개발 공수와 단가 산출 근거를 문서로 제공합니다. 평가에서 가장 많이 지적받는 부분입니다.",
  },
  {
    title: "기술 파트 작성 지원",
    desc: "시스템 구성도, 연동 방식, 도입 효과 같은 기술 항목의 초안을 작성해 드립니다.",
  },
  {
    title: "일정 역산",
    desc: "협약 기간 안에 구축이 끝나도록 개발 일정을 역산해 잡습니다. 정산 시점에 문제가 없도록.",
  },
]

export default function PolicyFundPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <Navigation />

      <section className="relative overflow-hidden pt-36 pb-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%]"
            style={{
              background:
                "radial-gradient(circle at center, rgba(34, 197, 94, 0.35) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(0, 0, 0, 0) 80%)",
              filter: "blur(40px)",
            }}
          />
          <div
            className="absolute -bottom-[20%] -right-[10%] w-[35%] h-[35%]"
            style={{
              background: "radial-gradient(circle at center, rgba(59, 130, 246, 0.4) 0%, rgba(0, 0, 0, 0) 75%)",
              filter: "blur(40px)",
            }}
          />
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <p className="text-green-400 mb-4 text-sm tracking-widest">GOVERNMENT SUPPORT PROGRAMS</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 text-transparent bg-clip-text max-w-3xl">
            예산이 발목을 잡는다면
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl leading-relaxed mb-6">
            인사노무 시스템 구축은 정부·지자체 지원사업의 대상이 되는 경우가 많습니다. 특히 제조업이라면 스마트 제조혁신
            과제 안에 근태·인력 관리가 포함됩니다.
          </p>
          <p className="text-gray-400 max-w-3xl leading-relaxed mb-10">
            노무닷컴은 <span className="text-white">기능 명세와 원가 산정, 기술 문서 작성</span>을 맡아 신청 과정을
            돕습니다. 구축은 그다음 일입니다.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
          >
            지원사업 적합성 진단받기
          </Link>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20">
        <div className="bg-amber-500/5 border border-amber-500/30 rounded-xl p-6 mb-16 max-w-4xl">
          <p className="text-amber-300/90 text-sm font-medium mb-2">지원 금액과 요건은 이 페이지에 적지 않습니다</p>
          <p className="text-gray-300 text-sm leading-relaxed">
            지원 한도, 자부담 비율, 신청 자격은 사업마다 다르고 해마다 바뀝니다. 정확한 조건은 <span className="text-white">해당
            연도 공고 원문</span>이 유일한 근거입니다. 아래 각 사업의 공식 링크에서 최신 공고를 확인해 주세요.
            상담 시에는 지금 열려 있는 공고를 함께 확인해 드립니다.
          </p>
        </div>

        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-green-400">어떤 사업이 있나</h2>
          <p className="text-gray-400 mb-8 max-w-3xl">
            업종과 규모에 따라 들어갈 수 있는 문이 다릅니다. 크게 세 갈래로 보시면 됩니다.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {programs.map((p) => (
              <div
                key={p.name}
                className={`bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 ${p.border} transition-all duration-300 flex flex-col`}
              >
                <span className="text-xs bg-white/10 text-gray-300 px-3 py-1 rounded-full self-start mb-4">
                  {p.who}
                </span>
                <h3 className={`text-xl font-semibold mb-3 ${p.accent}`}>{p.name}</h3>
                <p className="text-gray-300 text-sm mb-5 leading-relaxed">{p.desc}</p>
                <div className="mb-5">
                  <p className="text-xs text-gray-500 mb-2 tracking-wide">주로 인정되는 과제</p>
                  <ul className="space-y-1.5 text-gray-400 text-sm">
                    {p.fits.map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                </div>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${p.accent} text-sm hover:underline mt-auto`}
                >
                  {p.linkLabel} →
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-blue-400">신청부터 구축까지</h2>
          <p className="text-gray-400 mb-8 max-w-3xl">
            공고를 보고 나서 준비하면 대개 늦습니다. 무엇을 만들지가 먼저 정해져 있어야 합니다.
          </p>
          <div className="grid md:grid-cols-5 gap-6">
            {timeline.map((t) => (
              <div
                key={t.step}
                className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="text-3xl font-bold text-blue-400/50 mb-3">{t.step}</div>
                <h3 className="text-lg font-semibold mb-1">{t.title}</h3>
                <p className="text-xs text-gray-500 mb-3">{t.when}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-3 text-purple-400">개발사가 맡는 부분</h2>
          <p className="text-gray-400 mb-8 max-w-3xl">
            사업계획서에서 기업이 가장 막히는 곳이 기술 항목과 원가 산정입니다. 그 부분을 저희가 씁니다.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {ourPart.map((o) => (
              <div
                key={o.title}
                className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold mb-3 text-purple-400">{o.title}</h3>
                <p className="text-gray-300 leading-relaxed text-sm">{o.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-6 max-w-3xl leading-relaxed">
            신청 주체는 기업이며, 선정 여부는 평가 기관이 결정합니다. 노무닷컴은 선정을 보장하지 않습니다. 기술 문서와
            원가 근거를 갖추는 데까지가 저희 역할입니다.
          </p>
        </section>

        <section className="text-center">
          <h2 className="text-3xl font-bold mb-6">지금 열려 있는 공고부터 같이 보시죠</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            업종, 상시 근로자 수, 소재지만 알려주시면 해당되는 사업이 있는지 확인해 드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
            >
              적합성 진단 문의
            </Link>
            <Link
              href="/estimate"
              className="inline-block border border-white/20 hover:border-white/50 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
            >
              구축 범위부터 잡기
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
