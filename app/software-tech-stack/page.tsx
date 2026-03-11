import Navigation from "@/components/navigation"
import { Code, Database, Server, GitBranch, Layers } from "lucide-react"

export default function SoftwareTechStackPage() {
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
            소프트웨어 기술 스택
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            저희는 다양한 프로젝트 요구사항을 충족하기 위해 폭넓은 소프트웨어 기술을 활용합니다. 아래는 주요 구성
            요소입니다.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* 프로그래밍 언어 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300">
            <div className="flex items-start gap-6">
              <div className="hidden md:block">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg">
                  <Code className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-6 text-blue-400 flex items-center gap-3">
                  <Code className="w-7 h-7 md:hidden" /> 프로그래밍 언어
                </h2>
                <p className="text-gray-300 mb-6">
                  다양한 고객의 필요를 충족하기 위해 여러 프로그래밍 언어를 사용합니다:
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-blue-300">Java</h3>
                    <p className="text-gray-400">엔터프라이즈급 애플리케이션 개발</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-blue-300">Python</h3>
                    <p className="text-gray-400">스크립팅, 데이터 분석, 백엔드 개발</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-blue-300">JavaScript</h3>
                    <p className="text-gray-400">동적 웹 애플리케이션 개발</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-blue-300">C#</h3>
                    <p className="text-gray-400">Windows 기반 및 .NET 애플리케이션 개발</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 프레임워크 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-purple-500/30 transition-all duration-300">
            <div className="flex items-start gap-6">
              <div className="hidden md:block">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center shadow-lg">
                  <Layers className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-6 text-purple-400 flex items-center gap-3">
                  <Layers className="w-7 h-7 md:hidden" /> 프레임워크
                </h2>
                <p className="text-gray-300 mb-6">
                  개발 속도를 높이고 안정적인 코드를 제공하기 위해 업계 선도 프레임워크를 사용합니다:
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-purple-300">Spring</h3>
                    <p className="text-gray-400">Java 기반 애플리케이션</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-purple-300">Django & Flask</h3>
                    <p className="text-gray-400">Python 기반 백엔드 개발</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-purple-300">React & Angular</h3>
                    <p className="text-gray-400">프론트엔드 개발</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-purple-300">.NET</h3>
                    <p className="text-gray-400">C# 프로젝트</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 데이터베이스 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-green-500/30 transition-all duration-300">
            <div className="flex items-start gap-6">
              <div className="hidden md:block">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center shadow-lg">
                  <Database className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-6 text-green-400 flex items-center gap-3">
                  <Database className="w-7 h-7 md:hidden" /> 데이터베이스
                </h2>
                <p className="text-gray-300 mb-6">
                  데이터 관리를 위해 관계형 및 비관계형 데이터베이스를 모두 활용합니다:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-green-300">MySQL, PostgreSQL</h3>
                    <p className="text-gray-400">구조화된 데이터 관리</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-green-300">MongoDB, Cassandra</h3>
                    <p className="text-gray-400">비구조화 또는 반구조화 데이터 처리</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DevOps 도구 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-amber-500/30 transition-all duration-300">
            <div className="flex items-start gap-6">
              <div className="hidden md:block">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center shadow-lg">
                  <GitBranch className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-6 text-amber-400 flex items-center gap-3">
                  <GitBranch className="w-7 h-7 md:hidden" /> DevOps 도구
                </h2>
                <p className="text-gray-300 mb-6">원활한 개발, 테스트, 배포를 보장하기 위해 다음 도구를 사용합니다:</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-amber-300">Docker</h3>
                    <p className="text-gray-400">컨테이너화</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-amber-300">Kubernetes</h3>
                    <p className="text-gray-400">오케스트레이션</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-amber-300">Jenkins</h3>
                    <p className="text-gray-400">지속적 통합 및 배포</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-amber-300">Git</h3>
                    <p className="text-gray-400">버전 관리</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RAP 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-indigo-500/30 transition-all duration-300">
            <div className="flex items-start gap-6">
              <div className="hidden md:block">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-400 flex items-center justify-center shadow-lg">
                  <Server className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-6 text-indigo-400 flex items-center gap-3">
                  <Server className="w-7 h-7 md:hidden" /> RAP (Rapid Application Development)
                </h2>
                <p className="text-gray-300 mb-6">
                  개발 주기를 단축하기 위해 신속한 애플리케이션 개발(RAP) 도구와 접근 방식을 활용합니다:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-indigo-300">로우코드 플랫폼</h3>
                    <p className="text-gray-400">
                      OutSystems, Mendix와 같은 플랫폼을 통해 빠른 프로토타이핑과 배포 가능
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-indigo-300">프레임워크</h3>
                    <p className="text-gray-400">
                      Ruby on Rails와 같이 설정보다 관례를 우선시하여 개발 속도를 높이는 도구 사용
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 기술 스택 시각화 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">기술 스택 시각화</h2>
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="grid grid-cols-3 md:grid-cols-5 gap-6 justify-items-center">
              {[
                { name: "Java", icon: "/placeholder.svg?height=60&width=60" },
                { name: "Python", icon: "/placeholder.svg?height=60&width=60" },
                { name: "React", icon: "/placeholder.svg?height=60&width=60" },
                { name: "Spring", icon: "/placeholder.svg?height=60&width=60" },
                { name: "MongoDB", icon: "/placeholder.svg?height=60&width=60" },
                { name: "PostgreSQL", icon: "/placeholder.svg?height=60&width=60" },
                { name: "Docker", icon: "/placeholder.svg?height=60&width=60" },
                { name: "Kubernetes", icon: "/placeholder.svg?height=60&width=60" },
                { name: "Git", icon: "/placeholder.svg?height=60&width=60" },
                { name: "Jenkins", icon: "/placeholder.svg?height=60&width=60" },
              ].map((tech, index) => (
                <div key={index} className="flex flex-col items-center group">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-white/20 transition-all duration-300 transform group-hover:scale-110">
                    <img src={tech.icon || "/placeholder.svg"} alt={tech.name} className="w-10 h-10 md:w-12 md:h-12" />
                  </div>
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA 섹션 */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">최신 기술로 프로젝트를 시작하세요</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            노무닷컴의 다양한 기술 스택을 활용하여 기업 인사/노무 분야에 최적화된 솔루션을 제공해 드립니다.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            프로젝트 문의하기
          </a>
        </div>
      </div>
    </div>
  )
}
