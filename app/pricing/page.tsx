import type { Metadata } from "next"
import Link from "next/link"
import Navigation from "@/components/navigation"

export const metadata: Metadata = {
  title: "서비스 및 가격",
  description:
    "인사관리 플랫폼, 근태·급여 시스템, 전자근로계약, 노동법 AI까지 서비스별 개발 비용 구간과 스타터·프로·엔터프라이즈 패키지를 공개합니다. 구독형과 자체 구축의 총비용 비교도 함께 제공합니다.",
  alternates: { canonical: "/pricing" },
}


export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <Navigation />

      {/* Hero Section with Background Elements */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Top-right corner gradient */}
          <div
            className="absolute -top-[10%] -right-[10%] w-[30%] h-[30%]"
            style={{
              background:
                "radial-gradient(circle at center, rgba(56, 189, 248, 0.8) 0%, rgba(79, 70, 229, 0.5) 50%, rgba(0, 0, 0, 0) 80%)",
              filter: "blur(30px)",
            }}
          />

          {/* Bottom-left corner gradient */}
          <div
            className="absolute -bottom-[10%] -left-[10%] w-[30%] h-[30%]"
            style={{
              background:
                "radial-gradient(circle at center, rgba(167, 139, 250, 0.8) 0%, rgba(79, 70, 229, 0.5) 50%, rgba(0, 0, 0, 0) 80%)",
              filter: "blur(30px)",
            }}
          />

          {/* Additional ambient light */}
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%]"
            style={{
              background: "radial-gradient(circle at center, rgba(59, 130, 246, 0.3) 0%, rgba(0, 0, 0, 0) 70%)",
              filter: "blur(30px)",
            }}
          />
        </div>

        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            서비스 및 가격
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            노무닷컴은 기업 인사/노무 분야에 특화된 웹 개발, 앱 개발, AI 솔루션을 제공합니다.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* 판단 배너 — 금액표보다 먼저 봐야 할 것 */}
        <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/25 rounded-xl p-6 md:p-8 mb-16">
          <h2 className="text-2xl font-semibold mb-3">금액표보다 먼저 정할 것이 있습니다</h2>
          <p className="text-gray-300 leading-relaxed mb-3 max-w-3xl">
            아래 구간은 기능 범위 기준의 개발 비용입니다. 그런데 많은 회사가 먼저 막히는 질문은 따로 있습니다.
            <span className="text-white"> 기성 서비스를 구독할 것인가, 직접 만들 것인가.</span>
          </p>
          <p className="text-gray-400 leading-relaxed mb-6 max-w-3xl">
            구독형은 초기 비용이 낮지만 인원에 비례해 매달 늘어나고, 자체 구축은 반대입니다. 인원 수와 쓰는 기간에
            따라 답이 갈리므로 숫자로 확인하는 쪽이 빠릅니다.
          </p>
          <Link
            href="/pricing/tco"
            className="inline-block bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full px-6 py-3 transition-colors"
          >
            TCO 계산기로 비교해 보기 →
          </Link>
        </div>

        {/* 웹 개발 서비스 섹션 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-blue-400">웹 개발 서비스</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">반응형 웹사이트</h3>
              <p className="text-gray-300 mb-4">
                모든 디바이스에 최적화된 반응형 웹사이트를 개발합니다. 모바일, 태블릿, 데스크톱 등 다양한 화면 크기에
                맞게 자동으로 조정됩니다.
              </p>
              <div className="flex items-center justify-between">
                <p className="text-green-400 font-medium">50만원 ~ 300만원</p>
                <span className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">인기 서비스</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">인사관리 플랫폼</h3>
              <p className="text-gray-300 mb-4">
                급여관리, 근태관리, 4대보험 처리 등 기업 인사/노무 분야에 특화된 웹 플랫폼을 개발합니다.
              </p>
              <div className="flex items-center justify-between">
                <p className="text-green-400 font-medium">500만원 ~ 3,000만원</p>
                <span className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">전문 분야</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">노무관리 솔루션</h3>
              <p className="text-gray-300 mb-4">
                취업규칙 관리, 근로계약서 전자서명, 인사기록 관리 등 노무관리에 필요한 모든 기능을 갖춘 웹 솔루션을 개발합니다.
              </p>
              <p className="text-green-400 font-medium">800만원 ~ 5,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">웹 애플리케이션</h3>
              <p className="text-gray-300 mb-4">
                복잡한 기능과 상호작용이 필요한 웹 애플리케이션을 개발합니다. SPA(Single Page Application) 기술을
                활용하여 빠르고 반응성 높은 웹앱을 구현합니다.
              </p>
              <p className="text-green-400 font-medium">1,000만원 ~ 5,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">CMS 개발</h3>
              <p className="text-gray-300 mb-4">
                콘텐츠 관리 시스템(CMS)을 개발하여 웹사이트 콘텐츠를 쉽게 관리할 수 있도록 합니다. 사용자 친화적인
                관리자 패널을 제공합니다.
              </p>
              <p className="text-green-400 font-medium">300만원 ~ 1,500만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">웹사이트 리뉴얼</h3>
              <p className="text-gray-300 mb-4">
                기존 웹사이트를 최신 디자인과 기술로 리뉴얼합니다. 사용자 경험을 개선하고 최신 웹 표준을 준수하는
                웹사이트로 업그레이드합니다.
              </p>
              <p className="text-green-400 font-medium">200만원 ~ 1,000만원</p>
            </div>
          </div>
        </div>

        {/* 앱 개발 서비스 섹션 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-purple-400">앱 개발 서비스</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">네이티브 앱 개발</h3>
              <p className="text-gray-300 mb-4">
                iOS(Swift) 및 Android(Kotlin/Java) 플랫폼에 최적화된 네이티브 앱을 개발합니다. 각 플랫폼의 특성을 최대한
                활용한 고성능 앱을 제공합니다.
              </p>
              <div className="flex items-center justify-between">
                <p className="text-green-400 font-medium">1,000만원 ~ 5,000만원</p>
                <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">고급 서비스</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">크로스 플랫폼 앱</h3>
              <p className="text-gray-300 mb-4">
                React Native, Flutter 등의 기술을 활용하여 iOS와 Android 모두에서 작동하는 크로스 플랫폼 앱을
                개발합니다. 개발 비용과 시간을 절약할 수 있습니다.
              </p>
              <div className="flex items-center justify-between">
                <p className="text-green-400 font-medium">800만원 ~ 3,000만원</p>
                <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">인기 서비스</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">인사관리 앱</h3>
              <p className="text-gray-300 mb-4">
                급여명세서 조회, 근태관리, 전자결재 등 인사/노무 분야에 특화된 모바일 앱을 개발합니다. 근로자, 관리자, 경영진을 위한 맞춤형 기능을 제공합니다.
              </p>
              <div className="flex items-center justify-between">
                <p className="text-green-400 font-medium">1,000만원 ~ 4,000만원</p>
                <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">전문 분야</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">앱 스토어 최적화</h3>
              <p className="text-gray-300 mb-4">
                앱 스토어 최적화(ASO)를 통해 앱의 가시성과 다운로드 수를 증가시킵니다. 키워드 최적화, 스크린샷 개선,
                리뷰 관리 등을 포함합니다.
              </p>
              <p className="text-green-400 font-medium">100만원 ~ 500만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">앱 유지보수</h3>
              <p className="text-gray-300 mb-4">
                기존 앱의 버그 수정, 성능 최적화, 새로운 기능 추가 등 유지보수 서비스를 제공합니다. 정기적인 업데이트로
                앱의 품질을 유지합니다.
              </p>
              <p className="text-green-400 font-medium">월 30만원 ~ 100만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">하이브리드 웹앱</h3>
              <p className="text-gray-300 mb-4">
                웹 기술을 활용한 하이브리드 앱을 개발합니다. 웹사이트를 앱으로 변환하거나, 웹 기술로 앱을 구현하여
                비용을 절감합니다.
              </p>
              <p className="text-green-400 font-medium">500만원 ~ 2,000만원</p>
            </div>
          </div>
        </div>

        {/* AI 솔루션 섹션 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-amber-400">AI 솔루션</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">노동법 AI 챗봇</h3>
              <p className="text-gray-300 mb-4">
                자연어 처리 기술을 활용한 노동법 AI 챗봇을 개발합니다. 근로자 상담, 노무 질의응답, 규정 안내 등 다양한 용도로
                활용할 수 있습니다.
              </p>
              <div className="flex items-center justify-between">
                <p className="text-green-400 font-medium">500만원 ~ 3,000만원</p>
                <span className="text-xs bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full">인기 서비스</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">인건비 예측 시스템</h3>
              <p className="text-gray-300 mb-4">
                머신러닝 알고리즘을 활용한 인건비 예측 시스템을 개발합니다. 이직률 예측, 인건비 변동 분석, 인력 수급 예측 등 HR 분야에 특화된 예측 모델을 제공합니다.
              </p>
              <div className="flex items-center justify-between">
                <p className="text-green-400 font-medium">1,000만원 ~ 5,000만원</p>
                <span className="text-xs bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full">전문 분야</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">급여/퇴직금 자동계산</h3>
              <p className="text-gray-300 mb-4">
                통상임금·평균임금 산정부터 연장·야간·휴일수당, 퇴직금과 퇴직연금 부담금까지 자동으로 계산합니다.
                계산마다 산식과 근거 조항을 남겨 감사와 분쟁에 대응할 수 있습니다.
              </p>
              <p className="text-green-400 font-medium">2,000만원 ~ 8,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">근로계약서 자동생성</h3>
              <p className="text-gray-300 mb-4">
                기업 규모, 업종, 근로 형태에 맞는 근로계약서를 자동으로 생성하는 AI 시스템을 개발합니다. 법적 요건을 충족하는 문서를 즉시 생성합니다.
              </p>
              <p className="text-green-400 font-medium">1,500만원 ~ 7,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">4대보험 자동처리</h3>
              <p className="text-gray-300 mb-4">
                입·퇴사, 보수 변경, 휴직 등 이벤트가 생기면 필요한 신고 항목과 기한을 자동 판단해 신고서를 만듭니다.
                기한이 임박한 건은 담당자에게 먼저 알립니다.
              </p>
              <p className="text-green-400 font-medium">1,000만원 ~ 5,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">HR 데이터 분석</h3>
              <p className="text-gray-300 mb-4">
                대량의 인사 데이터를 AI로 분석하여 유용한 인사이트를 도출하는 시스템을 개발합니다. 이직률 분석, 근무패턴 분석, 인력 최적화 등에 활용할 수 있습니다.
              </p>
              <p className="text-green-400 font-medium">2,000만원 ~ 1억원</p>
            </div>
          </div>
        </div>

        {/* 패키지 서비스 섹션 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-green-400">패키지 서비스</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-green-500/50 transition-all duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-green-400">스타터 패키지</h3>
              <p className="text-gray-300 mb-6">소규모 사업장이나 스타트업을 위한 기본 패키지입니다.</p>
              <ul className="space-y-3 text-gray-300 mb-8">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  반응형 웹사이트 (5페이지)
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  기본 CMS 시스템
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  모바일 최적화
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  3개월 무료 유지보수
                </li>
              </ul>
              <p className="text-2xl font-bold text-green-400 mb-4">300만원 ~</p>
              <a
                href="/contact"
                className="block text-center bg-green-500 hover:bg-green-600 text-white rounded-lg py-2 px-4 transition-colors"
              >
                문의하기
              </a>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-green-500/50 transition-all duration-300 transform scale-105 shadow-lg">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-500 to-green-500 text-white text-sm font-bold py-1 px-4 rounded-tr-xl rounded-bl-xl">
                인기 패키지
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-green-400">프로 패키지</h3>
              <p className="text-gray-300 mb-6">중소기업 인사팀을 위한 종합 노무관리 패키지입니다.</p>
              <ul className="space-y-3 text-gray-300 mb-8">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  맞춤형 웹사이트 (무제한 페이지)
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  고급 CMS 시스템
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  근로자 관리 시스템
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  온라인 결제 시스템
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  크로스 플랫폼 모바일 앱
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  6개월 무료 유지보수
                </li>
              </ul>
              <p className="text-2xl font-bold text-green-400 mb-4">1,500만원 ~</p>
              <a
                href="/contact"
                className="block text-center bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white rounded-lg py-2 px-4 transition-colors"
              >
                문의하기
              </a>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-green-500/50 transition-all duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-green-400">엔터프라이즈 패키지</h3>
              <p className="text-gray-300 mb-6">대기업 HR 부서를 위한 고급 인사관리 패키지입니다.</p>
              <ul className="space-y-3 text-gray-300 mb-8">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  맞춤형 인사관리 플랫폼
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  종합 인사관리 시스템(HRMS)
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  네이티브 모바일 앱(iOS/Android)
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  AI 기반 인건비 분석 및 예측
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  실시간 노무 상담 시스템
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  12개월 무료 유지보수
                </li>
              </ul>
              <p className="text-2xl font-bold text-green-400 mb-4">5,000만원 ~</p>
              <a
                href="/contact"
                className="block text-center bg-green-500 hover:bg-green-600 text-white rounded-lg py-2 px-4 transition-colors"
              >
                문의하기
              </a>
            </div>
          </div>
        </div>

        {/* 문의하기 섹션 */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">맞춤형 견적이 필요하신가요?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            프로젝트의 규모와 요구사항에 따라 맞춤형 견적을 제공해 드립니다. 지금 바로 문의하여 자세한 상담을
            받아보세요.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            무료 견적 문의하기
          </a>
        </div>
      </div>
    </div>
  )
}
