import Navigation from "@/components/navigation"

export default function AIServicesPage() {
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
            AI 서비스
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            거북닷컴은 최신 인공지능 기술을 활용한 다양한 AI 서비스를 제공합니다. 교육 분야에 특화된 AI 솔루션으로 학습
            효과를 극대화하세요.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* 주요 AI 서비스 섹션 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-blue-400">주요 AI 서비스</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-blue-400">자연어 처리 (NLP)</h3>
              <p className="text-gray-300 mb-6">
                최신 자연어 처리 기술을 활용하여 텍스트 데이터를 분석하고 이해하는 AI 솔루션을 제공합니다. 텍스트 분석,
                감정 분석, 챗봇 등 다양한 NLP 서비스를 개발합니다.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-lg p-4">
                  <h4 className="text-lg font-medium mb-2 text-blue-300">AI 챗봇</h4>
                  <p className="text-gray-400 text-sm">학생들의 질문에 실시간으로 답변하는 지능형 챗봇 시스템</p>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <h4 className="text-lg font-medium mb-2 text-blue-300">텍스트 분석</h4>
                  <p className="text-gray-400 text-sm">학생 에세이 및 답안 분석으로 맞춤형 피드백 제공</p>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <h4 className="text-lg font-medium mb-2 text-blue-300">감정 분석</h4>
                  <p className="text-gray-400 text-sm">학생 피드백의 감정 분석으로 학습 만족도 측정</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-purple-400">컴퓨터 비전</h3>
              <p className="text-gray-300 mb-6">
                이미지와 비디오를 분석하고 이해하는 컴퓨터 비전 기술을 활용한 AI 솔루션을 제공합니다. 이미지 인식, 객체
                감지, 얼굴 인식 등 다양한 비전 서비스를 개발합니다.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-lg p-4">
                  <h4 className="text-lg font-medium mb-2 text-purple-300">문서 스캔</h4>
                  <p className="text-gray-400 text-sm">시험지 및 학습 자료 자동 스캔 및 디지털화</p>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <h4 className="text-lg font-medium mb-2 text-purple-300">객체 인식</h4>
                  <p className="text-gray-400 text-sm">교육 콘텐츠 내 객체 자동 인식 및 라벨링</p>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <h4 className="text-lg font-medium mb-2 text-purple-300">얼굴 인식</h4>
                  <p className="text-gray-400 text-sm">온라인 시험 감독 및 출석 확인 시스템</p>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <h4 className="text-lg font-medium mb-2 text-purple-300">감정 인식</h4>
                  <p className="text-gray-400 text-sm">학생의 표정을 통한 학습 참여도 및 이해도 분석</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 교육 특화 AI 솔루션 섹션 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-green-400">교육 특화 AI 솔루션</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-green-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-green-400">맞춤형 학습 추천</h3>
              <p className="text-gray-300 mb-4">
                학생의 학습 패턴, 강점, 약점을 분석하여 개인화된 학습 콘텐츠를 추천하는 AI 시스템입니다. 각 학생에게
                최적화된 학습 경로를 제시합니다.
              </p>
              <ul className="text-gray-400 space-y-2 mb-4">
                <li>• 학습 데이터 분석</li>
                <li>• 개인별 학습 패턴 파악</li>
                <li>• 맞춤형 콘텐츠 추천</li>
                <li>• 학습 효율성 최적화</li>
              </ul>
              <p className="text-green-400 font-medium">1,500만원 ~ 7,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-green-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-green-400">AI 자동 채점 시스템</h3>
              <p className="text-gray-300 mb-4">
                객관식, 주관식, 서술형 문제를 자동으로 채점하는 AI 시스템입니다. 교사의 업무 부담을 줄이고 즉각적인
                피드백을 제공합니다.
              </p>
              <ul className="text-gray-400 space-y-2 mb-4">
                <li>• 객관식/주관식 자동 채점</li>
                <li>• 서술형 답안 분석</li>
                <li>• 오답 패턴 분석</li>
                <li>• 맞춤형 피드백 제공</li>
              </ul>
              <p className="text-green-400 font-medium">2,000만원 ~ 8,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-green-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-green-400">학습 분석 대시보드</h3>
              <p className="text-gray-300 mb-4">
                학생들의 학습 데이터를 실시간으로 분석하여 시각화하는 대시보드입니다. 교사와 학부모에게 학생의 학습
                상황을 한눈에 파악할 수 있게 합니다.
              </p>
              <ul className="text-gray-400 space-y-2 mb-4">
                <li>• 실시간 학습 현황 모니터링</li>
                <li>• 성취도 추적 및 분석</li>
                <li>• 학습 시간 및 패턴 분석</li>
                <li>• 맞춤형 리포트 생성</li>
              </ul>
              <p className="text-green-400 font-medium">1,000만원 ~ 5,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-green-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-green-400">AI 튜터링 시스템</h3>
              <p className="text-gray-300 mb-4">
                AI가 개인 교사 역할을 하는 지능형 튜터링 시스템입니다. 학생과의 상호작용을 통해 맞춤형 학습 지도를
                제공합니다.
              </p>
              <ul className="text-gray-400 space-y-2 mb-4">
                <li>• 실시간 질의응답</li>
                <li>• 개념 설명 및 예제 제공</li>
                <li>• 학습 진도 관리</li>
                <li>• 취약점 보완 학습</li>
              </ul>
              <p className="text-green-400 font-medium">3,000만원 ~ 1억원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-green-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-green-400">입시 예측 시스템</h3>
              <p className="text-gray-300 mb-4">
                학생의 성적과 과거 입시 데이터를 분석하여 대학 합격 가능성을 예측하는 AI 시스템입니다. 정확한 입시 전략
                수립을 지원합니다.
              </p>
              <ul className="text-gray-400 space-y-2 mb-4">
                <li>• 대학별 합격 가능성 예측</li>
                <li>• 최적의 지원 전략 제안</li>
                <li>• 목표 달성을 위한 학습 계획</li>
                <li>• 실시간 예측 업데이트</li>
              </ul>
              <p className="text-green-400 font-medium">2,000만원 ~ 8,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-green-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-green-400">AI 콘텐츠 생성기</h3>
              <p className="text-gray-300 mb-4">
                교육 콘텐츠를 자동으로 생성하는 AI 시스템입니다. 문제, 퀴즈, 학습 자료 등을 빠르고 효율적으로
                생성합니다.
              </p>
              <ul className="text-gray-400 space-y-2 mb-4">
                <li>• 맞춤형 문제 생성</li>
                <li>• 학습 자료 자동 생성</li>
                <li>• 다양한 난이도 조정</li>
                <li>• 교육과정 맞춤 콘텐츠</li>
              </ul>
              <p className="text-green-400 font-medium">1,500만원 ~ 6,000만원</p>
            </div>
          </div>
        </div>

        {/* 예측 분석 섹션 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-amber-400">예측 분석 서비스</h2>
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-amber-400">데이터 기반 예측 모델</h3>
                <p className="text-gray-300 mb-6">
                  머신러닝 알고리즘을 활용하여 교육 데이터를 분석하고 미래 트렌드를 예측하는 서비스입니다. 데이터 기반의
                  의사결정을 지원합니다.
                </p>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-amber-400 mr-2">✓</span>
                    <div>
                      <strong className="text-amber-300">학생 성취도 예측</strong>
                      <p className="text-sm text-gray-400">현재 학습 패턴을 기반으로 미래 성취도를 예측합니다.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-400 mr-2">✓</span>
                    <div>
                      <strong className="text-amber-300">중도 이탈 위험 예측</strong>
                      <p className="text-sm text-gray-400">
                        학습 참여도 데이터를 분석하여 중도 이탈 위험이 있는 학생을 식별합니다.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-400 mr-2">✓</span>
                    <div>
                      <strong className="text-amber-300">학습 자원 최적화</strong>
                      <p className="text-sm text-gray-400">
                        학습 자원 활용 패턴을 분석하여 최적의 자원 배분을 예측합니다.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-400 mr-2">✓</span>
                    <div>
                      <strong className="text-amber-300">입시 결과 예측</strong>
                      <p className="text-sm text-gray-400">과거 입시 데이터를 기반으로 합격 가능성을 예측합니다.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-white/5 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-4 text-amber-400">예측 분석 프로세스</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold mr-4 flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-amber-300 mb-1">데이터 수집</h4>
                      <p className="text-gray-400">학습 활동, 성적, 참여도 등 다양한 교육 데이터를 수집합니다.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold mr-4 flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-amber-300 mb-1">데이터 전처리</h4>
                      <p className="text-gray-400">수집된 데이터를 정제하고 분석에 적합한 형태로 변환합니다.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold mr-4 flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-amber-300 mb-1">모델 개발</h4>
                      <p className="text-gray-400">머신러닝 알고리즘을 활용하여 예측 모델을 개발합니다.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold mr-4 flex-shrink-0">
                      4
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-amber-300 mb-1">예측 및 분석</h4>
                      <p className="text-gray-400">개발된 모델을 통해 미래 트렌드를 예측하고 인사이트를 도출합니다.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold mr-4 flex-shrink-0">
                      5
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-amber-300 mb-1">시각화 및 보고</h4>
                      <p className="text-gray-400">예측 결과를 직관적인 대시보드로 시각화하여 제공합니다.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI 통합 섹션 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-purple-400">AI 통합 서비스</h2>
          <p className="text-xl text-gray-300 mb-8">
            기존 교육 시스템에 AI 기능을 통합하여 비즈니스 프로세스를 자동화하고 최적화합니다. 맞춤형 AI 솔루션으로 교육
            효율성을 향상시킵니다.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">LMS 통합 AI</h3>
              <p className="text-gray-300 mb-4">
                기존 학습 관리 시스템(LMS)에 AI 기능을 통합하여 학습 경험을 개선합니다. 개인화된 학습 경로, 자동 채점,
                학습 분석 등의 기능을 추가합니다.
              </p>
              <p className="text-green-400 font-medium">2,000만원 ~ 8,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">학생 관리 시스템 AI</h3>
              <p className="text-gray-300 mb-4">
                학생 관리 시스템에 AI를 통합하여 학생 데이터 분석, 출석 관리, 성적 관리 등을 자동화합니다. 교사의 행정
                업무 부담을 줄이고 효율성을 높입니다.
              </p>
              <p className="text-green-400 font-medium">1,500만원 ~ 6,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">온라인 시험 시스템 AI</h3>
              <p className="text-gray-300 mb-4">
                온라인 시험 시스템에 AI 감독, 부정행위 감지, 자동 채점 등의 기능을 통합합니다. 공정하고 효율적인 온라인
                시험 환경을 구축합니다.
              </p>
              <p className="text-green-400 font-medium">2,500만원 ~ 9,000만원</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">교육 콘텐츠 관리 AI</h3>
              <p className="text-gray-300 mb-4">
                교육 콘텐츠 관리 시스템에 AI를 통합하여 콘텐츠 분류, 추천, 검색 등을 최적화합니다. 효율적인 콘텐츠
                관리와 활용을 지원합니다.
              </p>
              <p className="text-green-400 font-medium">1,800만원 ~ 7,000만원</p>
            </div>
          </div>
        </div>

        {/* 문의하기 섹션 */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">맞춤형 AI 솔루션이 필요하신가요?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            교육 분야에 특화된 AI 솔루션으로 학습 효과를 극대화하세요. 지금 바로 문의하여 자세한 상담을 받아보세요.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            AI 솔루션 문의하기
          </a>
        </div>
      </div>
    </div>
  )
}

