import Navigation from "@/components/navigation"
import { Brain, Cloud, Network, Cpu, Zap, Lightbulb, Shield, RefreshCw, Smartphone, Atom } from "lucide-react"

export default function AITechStackPage() {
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
            AI 기술 스택
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            저희는 최신 AI 기술을 활용하여 고객에게 혁신적이고 강력한 솔루션을 제공합니다. 아래는 AI 기술 스택의 주요
            구성 요소와 최신 동향입니다.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* 머신 러닝 프레임워크 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-purple-500/30 transition-all duration-300">
            <div className="flex items-start gap-6">
              <div className="hidden md:block">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center shadow-lg">
                  <Brain className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-6 text-purple-400 flex items-center gap-3">
                  <Brain className="w-7 h-7 md:hidden" /> 머신 러닝 프레임워크
                </h2>
                <p className="text-gray-300 mb-6">최첨단 프레임워크를 통해 AI 솔루션을 구축합니다:</p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-purple-300">TensorFlow</h3>
                    <p className="text-gray-400">딥 러닝 모델 개발 및 배포</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-purple-300">PyTorch</h3>
                    <p className="text-gray-400">연구 및 프로토타이핑에 최적화된 딥 러닝 프레임워크</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-purple-300">scikit-learn</h3>
                    <p className="text-gray-400">전통적인 머신 러닝 알고리즘 구현</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 클라우드 AI 서비스 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300">
            <div className="flex items-start gap-6">
              <div className="hidden md:block">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg">
                  <Cloud className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-6 text-blue-400 flex items-center gap-3">
                  <Cloud className="w-7 h-7 md:hidden" /> 클라우드 AI 서비스
                </h2>
                <p className="text-gray-300 mb-6">
                  확장 가능한 인프라를 활용하기 위해 주요 클라우드 플랫폼에 AI 모델을 배포합니다:
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-blue-300">AWS SageMaker</h3>
                    <p className="text-gray-400">완전 관리형 머신 러닝 서비스</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-blue-300">Google AI Platform</h3>
                    <p className="text-gray-400">엔드 투 엔드 ML 개발 및 배포 플랫폼</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-blue-300">Azure Machine Learning</h3>
                    <p className="text-gray-400">엔터프라이즈급 ML 서비스</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MCP 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-green-500/30 transition-all duration-300">
            <div className="flex items-start gap-6">
              <div className="hidden md:block">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center shadow-lg">
                  <Network className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-6 text-green-400 flex items-center gap-3">
                  <Network className="w-7 h-7 md:hidden" /> MCP (Multi-Cloud Platform)
                </h2>
                <p className="text-gray-300 mb-6">
                  유연성과 공급업체 종속성(lock-in) 회피를 위해 다중 클라우드 전략을 채택합니다. 이를 통해 여러 클라우드
                  제공업체에 걸쳐 AI 워크로드를 배포할 수 있으며, 높은 가용성과 확장성이 요구되는 AI 프로젝트에 특히
                  유리합니다.
                </p>
                <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                  <h3 className="text-xl font-semibold mb-2 text-green-300">주요 이점</h3>
                  <ul className="grid md:grid-cols-3 gap-4 text-gray-300">
                    <li className="flex items-center gap-2">
                      <span className="text-green-400">✓</span> 클라우드 간 워크로드 이동성
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-400">✓</span> 비용 최적화
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-400">✓</span> 리스크 분산
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-400">✓</span> 고가용성
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-400">✓</span> 지역별 규제 준수
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-400">✓</span> 최적의 서비스 선택
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 최신 AI 동향 섹션 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-amber-400">최신 AI 동향</h2>
          <p className="text-gray-300 mb-8">
            AI 분야의 최신 트렌드를 반영하여 다음과 같은 기술과 접근 방식을 도입하고 있습니다:
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Lightbulb,
                title: "생성 AI (Generative AI)",
                desc: "GPT, DALL-E와 같은 모델을 활용한 콘텐츠 생성 및 디자인 혁신",
                color: "from-amber-500 to-orange-400",
              },
              {
                icon: Brain,
                title: "설명 가능 AI (Explainable AI)",
                desc: "특히 의료 및 금융과 같은 중요한 분야에서 신뢰 구축을 위한 해석 가능한 모델 개발",
                color: "from-blue-500 to-cyan-400",
              },
              {
                icon: Shield,
                title: "AI 윤리 (AI Ethics)",
                desc: "공정성, 투명성, 책임성을 보장하는 AI 개발 우선 순위화",
                color: "from-purple-500 to-pink-400",
              },
              {
                icon: Shield,
                title: "사이버 보안을 위한 AI",
                desc: "이상 탐지 및 위협 대응을 통해 보안 강화",
                color: "from-red-500 to-pink-400",
              },
              {
                icon: RefreshCw,
                title: "지속적 학습 (Continuous Learning)",
                desc: "전체 재훈련 없이 시간이 지나며 적응하고 학습하는 시스템 구현",
                color: "from-green-500 to-emerald-400",
              },
              {
                icon: Zap,
                title: "자율 학습 (Self-Directed Learning)",
                desc: "스스로 목표를 설정하고 학습하는 AI 에이전트 개발",
                color: "from-indigo-500 to-blue-400",
              },
              {
                icon: Smartphone,
                title: "엣지 컴퓨팅에서의 AI",
                desc: "실시간 처리를 위해 엣지 디바이스에 AI 모델 배포",
                color: "from-blue-500 to-cyan-400",
              },
              {
                icon: Network,
                title: "연합 학습 (Federated Learning)",
                desc: "데이터 프라이버시를 유지하면서 분산 디바이스 간 협력 모델 훈련",
                color: "from-purple-500 to-pink-400",
              },
              {
                icon: Cpu,
                title: "AI 기반 자동화",
                desc: "복잡한 비즈니스 프로세스 자동화로 효율성 향상",
                color: "from-amber-500 to-orange-400",
              },
              {
                icon: Atom,
                title: "퀀텀 AI (Quantum AI)",
                desc: "퀀텀 컴퓨팅과 AI의 교차점을 탐구하여 계산 집약적 문제 해결",
                color: "from-green-500 to-emerald-400",
              },
            ].map((trend, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${trend.color} flex items-center justify-center shadow-lg`}
                  >
                    <trend.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">{trend.title}</h3>
                </div>
                <p className="text-gray-300">{trend.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 응용 분야 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-indigo-500/30 transition-all duration-300">
            <div className="flex items-start gap-6">
              <div className="hidden md:block">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-400 flex items-center justify-center shadow-lg">
                  <Cpu className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-6 text-indigo-400 flex items-center gap-3">
                  <Cpu className="w-7 h-7 md:hidden" /> 응용 분야
                </h2>
                <p className="text-gray-300 mb-6">저희 AI 솔루션은 다양한 산업에 걸쳐 적용됩니다:</p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-indigo-300">의료</h3>
                    <p className="text-gray-400">질병 진단 지원, 의료 영상 분석, 개인화된 치료 계획</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-indigo-300">교육</h3>
                    <p className="text-gray-400">개인화된 학습 플랫폼, 학생 성취도 예측, 맞춤형 교육 콘텐츠</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
                    <h3 className="text-xl font-semibold mb-2 text-indigo-300">산업 자동화</h3>
                    <p className="text-gray-400">예측 유지보수, 품질 관리, 공정 최적화</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI 기술 시각화 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">AI 기술 시각화</h2>
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="grid grid-cols-3 md:grid-cols-5 gap-6 justify-items-center">
              {[
                { name: "TensorFlow", icon: "/placeholder.svg?height=60&width=60" },
                { name: "PyTorch", icon: "/placeholder.svg?height=60&width=60" },
                { name: "AWS SageMaker", icon: "/placeholder.svg?height=60&width=60" },
                { name: "Google AI", icon: "/placeholder.svg?height=60&width=60" },
                { name: "Azure ML", icon: "/placeholder.svg?height=60&width=60" },
                { name: "GPT", icon: "/placeholder.svg?height=60&width=60" },
                { name: "DALL-E", icon: "/placeholder.svg?height=60&width=60" },
                { name: "Quantum AI", icon: "/placeholder.svg?height=60&width=60" },
                { name: "Edge AI", icon: "/placeholder.svg?height=60&width=60" },
                { name: "Federated Learning", icon: "/placeholder.svg?height=60&width=60" },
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
          <h2 className="text-3xl font-bold mb-6">AI 기술로 비즈니스를 혁신하세요</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            거북닷컴의 최신 AI 기술 스택을 활용하여 귀하의 비즈니스에 혁신적인 솔루션을 제공해 드립니다.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            AI 솔루션 문의하기
          </a>
        </div>
      </div>
    </div>
  )
}

