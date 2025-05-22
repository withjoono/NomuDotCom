import Navigation from "@/components/navigation"

export default function AdvantagesPage() {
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
            우리의 강점
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            거북닷컴이 다른 개발사와 차별화되는 강점을 소개합니다. 교육 분야에 특화된 전문성과 경험을 바탕으로 최고의
            서비스를 제공합니다.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* 교육 분야 전문성 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-blue-400">교육 분야 전문성</h2>
                <p className="text-gray-300 mb-6">
                  거북닷컴은 교육 플랫폼과 홈페이지 개발에만 집중하여 높은 전문성을 유지하고 있습니다. 교육 분야의
                  특수성을 이해하고 최적화된 솔루션을 제공합니다.
                </p>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-blue-400 mr-2">✓</span>
                    <div>
                      <strong className="text-blue-300">교육 분야 특화 개발</strong>
                      <p className="text-sm text-gray-400">
                        학원, 교육기관, 학교 등 교육 분야에 특화된 개발 경험을 보유하고 있습니다.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-400 mr-2">✓</span>
                    <div>
                      <strong className="text-blue-300">교육 시스템 이해</strong>
                      <p className="text-sm text-gray-400">
                        한국 교육 시스템과 입시 제도에 대한 깊은 이해를 바탕으로 최적화된 솔루션을 제공합니다.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-400 mr-2">✓</span>
                    <div>
                      <strong className="text-blue-300">학습 관리 시스템 전문성</strong>
                      <p className="text-sm text-gray-400">
                        학습 관리 시스템(LMS) 개발에 대한 전문 지식과 경험을 보유하고 있습니다.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-400 mr-2">✓</span>
                    <div>
                      <strong className="text-blue-300">교육 콘텐츠 관리 노하우</strong>
                      <p className="text-sm text-gray-400">
                        교육 콘텐츠 관리 및 제공에 대한 노하우를 바탕으로 효율적인 시스템을 구축합니다.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-white/5 rounded-xl p-6 flex flex-col justify-center">
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-blue-400">교육 분야 개발 실적</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold text-blue-400 mb-2">50+</p>
                      <p className="text-gray-400 text-sm">교육 플랫폼 개발</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold text-blue-400 mb-2">100+</p>
                      <p className="text-gray-400 text-sm">교육기관 웹사이트</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold text-blue-400 mb-2">30+</p>
                      <p className="text-gray-400 text-sm">학습 관리 시스템</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold text-blue-400 mb-2">20+</p>
                      <p className="text-gray-400 text-sm">교육용 모바일 앱</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-blue-400">고객 만족도</h3>
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300">교육 분야 전문성</span>
                      <span className="text-blue-400 font-medium">98%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                      <div className="bg-blue-400 h-2.5 rounded-full" style={{ width: "98%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 기획부터 책임지는 개발사 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/5 rounded-xl p-6 flex flex-col justify-center">
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 text-amber-400">개발 프로세스</h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold mr-3 flex-shrink-0">
                        1
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-amber-300 mb-1">아이디어 수집</h4>
                        <p className="text-gray-400 text-sm">고객의 아이디어와 요구사항을 자세히 듣고 이해합니다.</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold mr-3 flex-shrink-0">
                        2
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-amber-300 mb-1">프로토타입 설계</h4>
                        <p className="text-gray-400 text-sm">저희가 직접 초기 프로토타입을 설계하고 제작합니다.</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold mr-3 flex-shrink-0">
                        3
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-amber-300 mb-1">피드백 반영</h4>
                        <p className="text-gray-400 text-sm">고객의 피드백을 즉시 반영하여 프로토타입을 개선합니다.</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold mr-3 flex-shrink-0">
                        4
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-amber-300 mb-1">개발 및 납품</h4>
                        <p className="text-gray-400 text-sm">
                          최종 프로토타입을 기반으로 완성도 높은 개발을 진행합니다.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-6 text-amber-400">기획부터 책임지는 개발사</h2>
                <p className="text-gray-300 mb-6">
                  거북닷컴은 프로토타입 제작 및 기획을 전담하여 의뢰인의 부담을 줄입니다. 아이디어만 주시면 나머지는
                  저희가 모두 책임지고 진행합니다.
                </p>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-amber-400 mr-2">✓</span>
                    <div>
                      <strong className="text-amber-300">의뢰인 부담 최소화</strong>
                      <p className="text-sm text-gray-400">
                        기획서, 와이어프레임, 디자인 등을 의뢰인이 준비할 필요가 없습니다.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-400 mr-2">✓</span>
                    <div>
                      <strong className="text-amber-300">빠른 프로토타입 제작</strong>
                      <p className="text-sm text-gray-400">
                        아이디어 수집 후 빠르게 프로토타입을 제작하여 시각화합니다.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-400 mr-2">✓</span>
                    <div>
                      <strong className="text-amber-300">즉각적인 피드백 반영</strong>
                      <p className="text-sm text-gray-400">
                        프로토타입에 대한 피드백을 즉시 반영하여 원하는 방향으로 발전시킵니다.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-400 mr-2">✓</span>
                    <div>
                      <strong className="text-amber-300">원스톱 서비스</strong>
                      <p className="text-sm text-gray-400">기획부터 개발, 배포, 유지보수까지 모든 과정을 책임집니다.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 경쟁력 있는 비용 섹션 */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-green-400">경쟁력 있는 비용</h2>
                <p className="text-gray-300 mb-6">
                  거북닷컴은 국내 최저 비용을 보장하며, 3개월 무료 유지 보수를 제공합니다. 합리적인 가격으로 고품질 개발
                  서비스를 경험하실 수 있습니다.
                </p>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">✓</span>
                    <div>
                      <strong className="text-green-300">국내 최저가 보장</strong>
                      <p className="text-sm text-gray-400">동일한 품질과 기능 대비 국내 최저 비용을 보장합니다.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">✓</span>
                    <div>
                      <strong className="text-green-300">3개월 무료 유지보수</strong>
                      <p className="text-sm text-gray-400">프로젝트 완료 후 3개월간 무료로 유지보수를 제공합니다.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">✓</span>
                    <div>
                      <strong className="text-green-300">명확한 가격 정책</strong>
                      <p className="text-sm text-gray-400">숨겨진 비용 없이 처음 제시된 견적대로 진행합니다.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">✓</span>
                    <div>
                      <strong className="text-green-300">단계별 결제</strong>
                      <p className="text-sm text-gray-400">프로젝트 진행 단계에 따라 분할 결제가 가능합니다.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-white/5 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-6 text-green-400">비용 비교</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">일반 개발사</span>
                      <span className="text-gray-300">1,000만원</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                      <div className="bg-gray-500 h-2.5 rounded-full" style={{ width: "100%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">프리랜서</span>
                      <span className="text-gray-300">800만원</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                      <div className="bg-gray-500 h-2.5 rounded-full" style={{ width: "80%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-green-400 font-medium">거북닷컴</span>
                      <span className="text-green-400 font-medium">600만원</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                      <div className="bg-green-500 h-2.5 rounded-full" style={{ width: "60%" }}></div>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4 text-green-400">추가 혜택</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold text-green-400 mb-2">3개월</p>
                      <p className="text-gray-400 text-sm">무료 유지보수</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold text-green-400 mb-2">30%</p>
                      <p className="text-gray-400 text-sm">추가 개발 할인</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold text-green-400 mb-2">무료</p>
                      <p className="text-gray-400 text-sm">도메인 등록</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold text-green-400 mb-2">무료</p>
                      <p className="text-gray-400 text-sm">SSL 인증서</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 기타 강점 섹션 */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
            <h3 className="text-xl font-semibold mb-4 text-purple-400">최신 기술력</h3>
            <p className="text-gray-300 mb-4">
              카이스트 교수팀과 협업하여 생성형 AI 기술을 적용합니다. 최신 기술 트렌드를 반영한 혁신적인 솔루션을
              제공합니다.
            </p>
            <ul className="text-gray-400 space-y-2">
              <li>• 생성형 AI 기술 적용</li>
              <li>• 카이스트 교수팀 협업</li>
              <li>• 최신 웹/앱 개발 기술 활용</li>
              <li>• 지속적인 기술 연구 개발</li>
            </ul>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-red-500/50 transition-all duration-300">
            <h3 className="text-xl font-semibold mb-4 text-red-400">대표의 독보적인 경험</h3>
            <p className="text-gray-300 mb-4">
              20년간의 학원 운영 경험과 IT 스타트업 창업 경험을 보유하고 있습니다. 교육 분야와 IT 분야의 전문 지식을
              결합한 독보적인 서비스를 제공합니다.
            </p>
            <ul className="text-gray-400 space-y-2">
              <li>• 20년 학원 운영 경험</li>
              <li>• IT 스타트업 창업 경험</li>
              <li>• 교육 분야 전문 지식</li>
              <li>• 실무 중심 접근 방식</li>
            </ul>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-indigo-500/50 transition-all duration-300">
            <h3 className="text-xl font-semibold mb-4 text-indigo-400">빠른 개발 속도</h3>
            <p className="text-gray-300 mb-4">
              교육 분야에 특화된 경험으로 일반적인 개발보다 빠른 프로젝트 완료가 가능합니다. 효율적인 개발 프로세스로
              시간과 비용을 절약해 드립니다.
            </p>
            <ul className="text-gray-400 space-y-2">
              <li>• 효율적인 개발 프로세스</li>
              <li>• 교육 분야 특화 템플릿</li>
              <li>• 신속한 프로토타입 제작</li>
              <li>• 빠른 피드백 반영 시스템</li>
            </ul>
          </div>
        </div>

        {/* 고객 후기 섹션 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">고객 후기</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold mr-4">
                  A
                </div>
                <div>
                  <h3 className="text-lg font-medium">김OO 원장님</h3>
                  <p className="text-gray-400 text-sm">서울 강남 OO학원</p>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                "아이디어만 전달했는데 기대 이상의 결과물을 받았습니다. 학생 관리가 훨씬 편리해졌고, 학부모님들의
                만족도도 높아졌습니다."
              </p>
              <div className="flex text-yellow-400">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold mr-4">
                  B
                </div>
                <div>
                  <h3 className="text-lg font-medium">이OO 대표님</h3>
                  <p className="text-gray-400 text-sm">부산 OO교육</p>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                "다른 개발사보다 비용이 저렴해서 걱정했는데, 오히려 더 좋은 퀄리티의 서비스를 받았습니다. 특히 무료
                유지보수 기간이 큰 도움이 되었습니다."
              </p>
              <div className="flex text-yellow-400">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold mr-4">
                  C
                </div>
                <div>
                  <h3 className="text-lg font-medium">박OO 선생님</h3>
                  <p className="text-gray-400 text-sm">대전 OO학원</p>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                "기획부터 개발까지 모든 과정을 책임져주셔서 정말 편했습니다. 특히 교육 분야에 대한 이해도가 높아서
                별도의 설명 없이도 원하는 기능을 구현해주셨습니다."
              </p>
              <div className="flex text-yellow-400">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
            </div>
          </div>
        </div>

        {/* 문의하기 섹션 */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">거북닷컴과 함께 시작하세요</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            교육 분야에 특화된 전문성과 경험을 바탕으로 최고의 서비스를 제공합니다. 지금 바로 문의하여 자세한 상담을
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

