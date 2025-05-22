import Navigation from "@/components/navigation"

export default function ServicesPage() {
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
            거북닷컴은 교육 분야에 특화된 다양한 웹 개발, 앱 개발, AI 솔루션을 제공합니다.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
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
              <h3 className="text-xl font-semibold mb-4 text-blue-400">교육 플랫폼</h3>
              <p className="text-gray-300 mb-4">
                학습 관리 시스템(LMS), 온라인 강의 플랫폼, 학생 관리 시스템 등 교육 분야에 특화된 웹 플랫폼을
                개발합니다.
              </p>
              <div className="flex items-center justify-between">
                <p className="text-green-400 font-medium">500만원 ~ 3,000만원</p>
                <span className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">전문 분야</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">전자상거래 솔루션</h3>
              <p className="text-gray-300 mb-4">
                온라인 쇼핑몰, 결제 시스템, 재고 관리 등 전자상거래에 필요한 모든 기능을 갖춘 웹 솔루션을 개발합니다.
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
              <h3 className="text-xl font-semibold mb-4 text-purple-400">교육용 앱</h3>
              <p className="text-gray-300 mb-4">
                학습 관리, 퀴즈, 과제, 성적 관리 등 교육 분야에 특화된 모바일 앱을 개발합니다. 학생, 교사, 학부모를 위한
                맞춤형 기능을 제공합니다.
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
              <h3 className="text-xl font-semibold mb-4 text-amber-400">맞춤형 AI 챗봇</h3>
              <p className="text-gray-300 mb-4">
                자연어 처리 기술을 활용한 맞춤형 AI 챗봇을 개발합니다. 고객 응대, 학습 지원, 정보 제공 등 다양한 용도로
                활용할 수 있습니다.
              </p>
              <div className="flex items-center justify-between">
                <p className="text-green-400 font-medium">500만원 ~ 3,000만원</p>
                <span className="text-xs bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full">인기 서비스</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">예측 분석 시스템</h3>
              <p className="text-gray-300 mb-4">
                머신러닝 알고리즘을 활용한 예측 분석 시스템을 개발합니다. 학생 성적 예측, 입시 결과 예측, 학습 성과 예측
                등 교육 분야에 특화된 예측 모델을 제공합니다.
              </p>
              <div className="flex items-center justify-between">
                <p className="text-green-400 font-medium">1,000만원 ~ 5,000만원</p>
                <span className="text-xs bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full">전문 분야</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">자동 채점 시스템</h3>
              <p className="text-gray-300 mb-4">
                AI를 활용한 자동 채점 시스템을 개발합니다. 객관식 문제뿐만 아니라 주관식, 서술형 문제도 자동으로
                채점하여 교사의 업무 부담을 줄입니다.
              </p>
              <p className="text-green-400 font-medium">2,000만원 ~ 8,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">맞춤형 학습 추천</h3>
              <p className="text-gray-300 mb-4">
                학생의 학습 패턴, 강점, 약점을 분석하여 맞춤형 학습 콘텐츠를 추천하는 AI 시스템을 개발합니다. 개인화된
                학습 경험을 제공합니다.
              </p>
              <p className="text-green-400 font-medium">1,500만원 ~ 7,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">이미지 인식 솔루션</h3>
              <p className="text-gray-300 mb-4">
                컴퓨터 비전 기술을 활용한 이미지 인식 솔루션을 개발합니다. 문서 스캔, 얼굴 인식, 객체 감지 등 다양한
                용도로 활용할 수 있습니다.
              </p>
              <p className="text-green-400 font-medium">1,000만원 ~ 5,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">AI 기반 데이터 분석</h3>
              <p className="text-gray-300 mb-4">
                대량의 데이터를 AI로 분석하여 유용한 인사이트를 도출하는 시스템을 개발합니다. 학생 데이터 분석, 학습
                패턴 분석 등에 활용할 수 있습니다.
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
              <p className="text-gray-300 mb-6">소규모 교육 기관이나 개인 교사를 위한 기본 패키지입니다.</p>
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
              <p className="text-gray-300 mb-6">중소규모 학원이나 교육 기관을 위한 종합 패키지입니다.</p>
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
                  학생 관리 시스템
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
              <p className="text-gray-300 mb-6">대규모 교육 기관이나 에듀테크 기업을 위한 고급 패키지입니다.</p>
              <ul className="space-y-3 text-gray-300 mb-8">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  맞춤형 교육 플랫폼
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  종합 학습 관리 시스템(LMS)
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  네이티브 모바일 앱(iOS/Android)
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  AI 기반 학습 분석 및 추천
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  실시간 화상 수업 시스템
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

