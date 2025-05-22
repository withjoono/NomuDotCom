import Navigation from "@/components/navigation"

export default function PolicyFundPage() {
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
            정책자금 컨설팅
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            국가지원금으로 원하는 플랫폼을 구축하세요. 거북닷컴이 정책자금 컨설팅을 도와드립니다.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <h2 className="text-2xl font-semibold mb-6 text-blue-400">예비창업패키지</h2>
            <p className="text-gray-300 mb-4">
              예비창업자를 위한 정부 지원 프로그램으로, 창업 아이디어 구체화와 사업화를 지원합니다.
            </p>
            <ul className="space-y-3 text-gray-300">
              <li>• 지원 금액: 최대 1억원 (평균 5천만원)</li>
              <li>• 지원 대상: 예비창업자 (창업 경험이 없거나 폐업 3년 이상)</li>
              <li>• 지원 내용: 사업화 자금, 창업 교육, 멘토링 등</li>
              <li>• 신청 시기: 매년 2~3월경</li>
            </ul>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <h2 className="text-2xl font-semibold mb-6 text-purple-400">초기창업패키지</h2>
            <p className="text-gray-300 mb-4">창업 초기 기업의 성장과 사업 안정화를 위한 정부 지원 프로그램입니다.</p>
            <ul className="space-y-3 text-gray-300">
              <li>• 지원 금액: 최대 1억원 (평균 7천만원)</li>
              <li>• 지원 대상: 창업 3년 이내 초기 기업</li>
              <li>• 지원 내용: 사업화 자금, 마케팅, 판로 개척 등</li>
              <li>• 신청 시기: 매년 3~4월경</li>
            </ul>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-green-400">거북닷컴 솔루션</h2>
          <p className="text-gray-300 mb-6">
            거북닷컴은 5년간 교육과 입시분야쪽 개발해 놓은 플랫폼들이 많습니다. 그 중, 당장 이달부터 수익을 낼 수 있는,
            수시/정시 예측 플랫폼을 이식해 드리겠습니다.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 rounded-xl p-6">
              <h3 className="text-xl font-medium mb-3 text-blue-400">정책자금 컨설팅 서비스</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• 정책자금 신청서 작성 지원</li>
                <li>• 사업계획서 작성 컨설팅</li>
                <li>• 발표 자료 준비 및 코칭</li>
                <li>• 정책자금 수혜 후 사업 진행 지원</li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-6">
              <h3 className="text-xl font-medium mb-3 text-purple-400">플랫폼 이식 서비스</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• 수시/정시 예측 플랫폼 이식</li>
                <li>• 맞춤형 교육 플랫폼 개발</li>
                <li>• 기존 플랫폼 커스터마이징</li>
                <li>• 수익 모델 구축 컨설팅</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-xl text-gray-300 mb-8">
            정책자금 컨설팅 및 플랫폼 이식에 관심이 있으신가요? 지금 바로 문의하세요!
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            문의하기
          </a>
        </div>
      </div>
    </div>
  )
}

