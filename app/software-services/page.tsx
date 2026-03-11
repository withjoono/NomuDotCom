import Navigation from "@/components/navigation"

export default function SoftwareServicesPage() {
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
            소프트웨어 서비스
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            노무닷컴은 노무 분야에 특화된 소프트웨어 개발 서비스를 제공합니다. 최신 기술과 노무 전문 지식을 활용하여 기업의 인사관리 요구에 맞는
            최적의 솔루션을 제공합니다.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* 웹 개발 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/3">
                <h2 className="text-3xl font-bold mb-4 text-blue-400">웹 개발</h2>
                <p className="text-gray-300 mb-6">
                  HTML, CSS, JavaScript 등으로 웹사이트를 설계하고 구축하며, React, Angular, Vuetify 같은 프레임워크를
                  사용합니다.
                </p>
                <div className="bg-white/5 rounded-xl p-4">
                  <h3 className="text-xl font-medium mb-3 text-blue-300">주요 기술 스택</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">React</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">Angular</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">Vue.js</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">Next.js</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">Node.js</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">Django</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-medium mb-4 text-blue-300">세부 내용</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">프론트엔드 개발</h4>
                    <p className="text-gray-400">
                      사용자 인터페이스와 경험을 중심으로 한 웹사이트의 시각적 부분을 개발합니다. 반응형 디자인으로 모든
                      디바이스에 최적화된 경험을 제공합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">백엔드 개발</h4>
                    <p className="text-gray-400">
                      서버, 데이터베이스, API를 구축하여 웹사이트의 기능적 부분을 개발합니다. 안정적이고 확장 가능한
                      시스템을 설계합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">풀스택 개발</h4>
                    <p className="text-gray-400">
                      프론트엔드와 백엔드를 모두 아우르는 종합적인 웹 개발 서비스를 제공합니다. 일관된 개발 방식으로
                      효율성을 높입니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">웹 애플리케이션 개발</h4>
                    <p className="text-gray-400">
                      복잡한 기능과 상호작용이 필요한 웹 애플리케이션을 개발합니다. SPA(Single Page Application) 기술을
                      활용하여 빠르고 반응성 높은 웹앱을 구현합니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 모바일 앱 개발 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/3">
                <h2 className="text-3xl font-bold mb-4 text-purple-400">모바일 앱 개발</h2>
                <p className="text-gray-300 mb-6">
                  iOS, Android 플랫폼용 애플리케이션을 개발하며, Swift, Java, 또는 React Native, Flutter 같은
                  크로스플랫폼 도구를 사용합니다.
                </p>
                <div className="bg-white/5 rounded-xl p-4">
                  <h3 className="text-xl font-medium mb-3 text-purple-300">주요 기술 스택</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-purple-400">Swift</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-purple-400">Java/Kotlin</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-purple-400">React Native</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-purple-400">Flutter</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-purple-400">Xamarin</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-purple-400">Ionic</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-medium mb-4 text-purple-300">세부 내용</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">네이티브 앱 개발</h4>
                    <p className="text-gray-400">
                      iOS(Swift) 및 Android(Java/Kotlin) 플랫폼에 최적화된 네이티브 앱을 개발합니다. 각 플랫폼의 특성을
                      최대한 활용한 고성능 앱을 제공합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">하이브리드 앱 개발</h4>
                    <p className="text-gray-400">
                      React Native, Flutter 등의 크로스 플랫폼 기술을 활용하여 iOS와 Android 모두에서 작동하는 앱을
                      개발합니다. 개발 비용과 시간을 절약할 수 있습니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">앱 테스트</h4>
                    <p className="text-gray-400">
                      다양한 디바이스와 OS 버전에서 앱의 기능, 성능, 사용성을 테스트합니다. 버그를 식별하고 수정하여
                      안정적인 앱을 보장합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">앱 배포</h4>
                    <p className="text-gray-400">
                      App Store와 Google Play Store에 앱을 등록하고 배포하는 과정을 지원합니다. 스토어 최적화(ASO)를
                      통해 앱의 가시성을 높입니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 소프트웨어 개발 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/3">
                <h2 className="text-3xl font-bold mb-4 text-green-400">소프트웨어 개발</h2>
                <p className="text-gray-300 mb-6">
                  데스크톱 또는 기업용 맞춤 소프트웨어를 개발하며, C++, Java, Python 등을 사용합니다.
                </p>
                <div className="bg-white/5 rounded-xl p-4">
                  <h3 className="text-xl font-medium mb-3 text-green-300">주요 기술 스택</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-green-400">C++</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-green-400">Java</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-green-400">Python</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-green-400">C#</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-green-400">.NET</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-green-400">Electron</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-medium mb-4 text-green-300">세부 내용</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">맞춤 애플리케이션 개발</h4>
                    <p className="text-gray-400">
                      기업의 특정 요구사항에 맞춘 소프트웨어 애플리케이션을 개발합니다. 비즈니스 프로세스를 자동화하고
                      효율성을 높이는 솔루션을 제공합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">시스템 통합</h4>
                    <p className="text-gray-400">
                      기존 시스템과 새로운 소프트웨어를 통합하여 원활한 데이터 흐름과 프로세스를 보장합니다. API 개발 및
                      미들웨어 구축을 통해 시스템 간 연결을 최적화합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">소프트웨어 유지보수</h4>
                    <p className="text-gray-400">
                      기존 소프트웨어의 버그 수정, 성능 최적화, 기능 추가 등 지속적인 유지보수 서비스를 제공합니다.
                      소프트웨어의 수명을 연장하고 가치를 극대화합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">데스크톱 애플리케이션</h4>
                    <p className="text-gray-400">
                      Windows, macOS, Linux 등 다양한 운영체제에서 작동하는 데스크톱 애플리케이션을 개발합니다. 크로스
                      플랫폼 기술을 활용하여 여러 환경에서 일관된 경험을 제공합니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 클라우드 서비스 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/3">
                <h2 className="text-3xl font-bold mb-4 text-amber-400">클라우드 서비스</h2>
                <p className="text-gray-300 mb-6">
                  AWS, Azure, GCP 같은 플랫폼에서 클라우드 마이그레이션, 아키텍처 설계, 애플리케이션 개발을 제공합니다.
                </p>
                <div className="bg-white/5 rounded-xl p-4">
                  <h3 className="text-xl font-medium mb-3 text-amber-300">주요 클라우드 플랫폼</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-amber-400">AWS</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-amber-400">Azure</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-amber-400">Google Cloud</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-amber-400">IBM Cloud</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-amber-400">Oracle Cloud</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-amber-400">Alibaba Cloud</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-medium mb-4 text-amber-300">세부 내용</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">클라우드 마이그레이션 전략</h4>
                    <p className="text-gray-400">
                      온프레미스 시스템을 클라우드로 이전하기 위한 전략을 수립하고 실행합니다. 리프트 앤 시프트,
                      리팩토링, 리플랫포밍 등 다양한 접근 방식을 활용합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">클라우드 아키텍처 설계</h4>
                    <p className="text-gray-400">
                      확장성, 가용성, 보안성을 고려한 최적의 클라우드 아키텍처를 설계합니다. 마이크로서비스, 서버리스 등
                      최신 아키텍처 패턴을 적용합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">클라우드 애플리케이션 개발</h4>
                    <p className="text-gray-400">
                      클라우드 네이티브 애플리케이션을 개발하여 클라우드 환경의 이점을 최대한 활용합니다. 컨테이너화,
                      오케스트레이션 등의 기술을 적용합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">클라우드 관리 및 최적화</h4>
                    <p className="text-gray-400">
                      클라우드 리소스를 모니터링하고 관리하여 비용을 최적화하고 성능을 향상시킵니다. 자동화 도구를
                      활용하여 클라우드 운영을 효율화합니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* IT 컨설팅 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/3">
                <h2 className="text-3xl font-bold mb-4 text-indigo-400">IT 컨설팅</h2>
                <p className="text-gray-300 mb-6">
                  기술 도입, 디지털 전환, 프로세스 최적화에 대한 전략적 조언을 제공합니다.
                </p>
                <div className="bg-white/5 rounded-xl p-4">
                  <h3 className="text-xl font-medium mb-3 text-indigo-300">컨설팅 접근 방식</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-indigo-400 mr-2">✓</span>
                      현황 분석 및 진단
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-400 mr-2">✓</span>
                      전략 수립 및 로드맵 작성
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-400 mr-2">✓</span>
                      솔루션 설계 및 제안
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-400 mr-2">✓</span>
                      구현 지원 및 변화 관리
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-400 mr-2">✓</span>
                      성과 측정 및 지속적 개선
                    </li>
                  </ul>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-medium mb-4 text-indigo-300">세부 내용</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">기술 전략 컨설팅</h4>
                    <p className="text-gray-400">
                      비즈니스 목표에 부합하는 기술 전략을 수립하고, 적절한 기술 도입 방안을 제시합니다. 기술 트렌드
                      분석과 경쟁사 벤치마킹을 통해 최적의 기술 포트폴리오를 구성합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">디지털 전환 컨설팅</h4>
                    <p className="text-gray-400">
                      기업의 디지털 성숙도를 진단하고, 디지털 전환을 위한 전략과 로드맵을 수립합니다. 조직, 프로세스,
                      기술 측면에서 종합적인 변화 관리 방안을 제시합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">프로세스 최적화</h4>
                    <p className="text-gray-400">
                      비즈니스 프로세스를 분석하고 개선점을 도출하여 효율성을 높이는 방안을 제시합니다. 자동화, 표준화,
                      간소화를 통해 프로세스 혁신을 지원합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">IT 거버넌스</h4>
                    <p className="text-gray-400">
                      IT 자원의 효율적인 관리와 통제를 위한 거버넌스 체계를 수립합니다. 정책, 프로세스, 조직 구조를
                      정비하여 IT 투자의 가치를 극대화합니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 지원 및 유지보수 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/3">
                <h2 className="text-3xl font-bold mb-4 text-red-400">지원 및 유지보수</h2>
                <p className="text-gray-300 mb-6">
                  소프트웨어 애플리케이션에 대한 지속적인 지원과 유지보수를 제공하며, 문제 해결, 버그 수정, 업데이트를
                  포함합니다.
                </p>
                <div className="bg-white/5 rounded-xl p-4">
                  <h3 className="text-xl font-medium mb-3 text-red-300">서비스 수준 계약(SLA)</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-300">기본 지원</span>
                      <span className="text-red-400">24시간 이내 응답</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">표준 지원</span>
                      <span className="text-red-400">12시간 이내 응답</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">프리미엄 지원</span>
                      <span className="text-red-400">4시간 이내 응답</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">긴급 지원</span>
                      <span className="text-red-400">1시간 이내 응답</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-medium mb-4 text-red-300">세부 내용</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">헬프데스크 지원</h4>
                    <p className="text-gray-400">
                      사용자의 문의와 이슈에 대응하는 헬프데스크 서비스를 제공합니다. 전화, 이메일, 채팅 등 다양한
                      채널을 통해 신속하게 지원합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">소프트웨어 업데이트</h4>
                    <p className="text-gray-400">
                      새로운 기능 추가, 성능 개선, 보안 패치 등 소프트웨어를 최신 상태로 유지하는 업데이트 서비스를
                      제공합니다. 정기적인 업데이트로 소프트웨어의 가치를 지속적으로 향상시킵니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">버그 수정</h4>
                    <p className="text-gray-400">
                      소프트웨어에서 발견된 버그와 오류를 신속하게 식별하고 수정합니다. 체계적인 테스트와 품질 관리를
                      통해 안정적인 소프트웨어 운영을 보장합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">시스템 유지보수</h4>
                    <p className="text-gray-400">
                      서버, 데이터베이스, 네트워크 등 시스템 인프라의 정기적인 점검과 유지보수를 수행합니다. 성능
                      모니터링과 최적화를 통해 시스템의 안정성을 유지합니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 자동화 서비스 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/3">
                <h2 className="text-3xl font-bold mb-4 text-blue-400">자동화 서비스</h2>
                <p className="text-gray-300 mb-6">
                  반복적인 비즈니스 프로세스를 자동화하여 업무 효율성을 높이고 인적 오류를 줄입니다. RPA 도구와 맞춤형
                  스크립팅 솔루션을 활용합니다.
                </p>
                <div className="bg-white/5 rounded-xl p-4">
                  <h3 className="text-xl font-medium mb-3 text-blue-300">자동화 도구</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">UiPath</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">Automation Anywhere</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">Blue Prism</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">Python</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">PowerShell</span>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <span className="text-blue-400">Node.js</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-medium mb-4 text-blue-300">세부 내용</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">반복적인 비즈니스 프로세스 자동화</h4>
                    <p className="text-gray-400">
                      데이터 입력, 보고서 생성, 이메일 발송과 같은 반복 작업을 자동화하여 수동 작업을 줄입니다. 직원들이
                      더 가치 있는 업무에 집중할 수 있도록 지원합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">RPA(Robotic Process Automation) 도구 사용</h4>
                    <p className="text-gray-400">
                      UiPath, Automation Anywhere 같은 도구를 사용하여 규칙 기반 작업을 자동화합니다. 사용자 인터페이스
                      수준에서 작동하여 기존 시스템을 변경하지 않고도 자동화가 가능합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">맞춤형 스크립팅 솔루션 개발</h4>
                    <p className="text-gray-400">
                      Python, PowerShell 같은 스크립팅 언어를 사용하여 특정 요구 사항에 맞춘 자동화 스크립트를
                      작성합니다. 복잡한 비즈니스 로직도 자동화할 수 있는 유연한 솔루션을 제공합니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">워크플로우 관리 시스템 통합</h4>
                    <p className="text-gray-400">
                      기존 시스템(예: ERP, CRM)과 통합된 자동화 워크플로우를 설계합니다. 시스템 간 데이터 흐름을
                      자동화하여 일관성과 정확성을 높입니다.
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-6">
                    <h4 className="text-lg font-medium mb-2 text-white">자동화 스크립트 모니터링 및 유지보수</h4>
                    <p className="text-gray-400">
                      자동화 솔루션의 지속적인 모니터링과 업데이트로 효율성을 유지합니다. 시스템 변경에 따른 스크립트
                      조정과 성능 최적화를 지원합니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 문의하기 섹션 */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">맞춤형 소프트웨어 솔루션이 필요하신가요?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            노무닷컴은 고객의 요구사항에 맞는 최적의 소프트웨어 솔루션을 제공합니다. 지금 바로 문의하여 자세한 상담을
            받아보세요.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            무료 상담 문의하기
          </a>
        </div>
      </div>
    </div>
  )
}
