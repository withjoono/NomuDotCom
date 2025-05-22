import Navigation from "@/components/navigation"

export default function HowWeWorkPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <Navigation />
      <div className="container mx-auto px-4">
        <section className="min-h-screen flex flex-col justify-center py-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            우리의 작업 방식
          </h1>
          <p className="text-xl text-gray-300 mb-12">
            당사는 외주 개발 회사로, 고객님의 아이디어를 기반으로 완성도 높은 제품을 제공하는 독창적인 개발 절차 방식을
            가지고 있습니다.
          </p>
        </section>

        {/* 거북닷컴의 개발 절차 섹션 */}
        <section className="min-h-screen flex flex-col justify-center py-20">
          <h2 className="text-3xl font-bold mb-6 text-blue-400">거북닷컴의 개발 절차</h2>
          <p className="text-gray-300 mb-8">
            저희는 어떤 제품이든, 3개월 내에, MVP제품을 제공하여, 의뢰인이 운영할 수 있도록 합니다. 그리고 9개월 동안,
            의뢰인이 제품을 사용하시면서, 피드백, 수정 사항 등을 주시면, 이를 기반으로 계속 제품을 업데이트하여,
            최종적으로 완성도 높은 제품을 제공합니다.
          </p>

          <div className="space-y-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-blue-600 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">1</span>
                  </div>
                </div>

                <div className="flex-grow">
                  <h2 className="text-2xl font-semibold mb-4 text-blue-400">아이디어 수집</h2>
                  <p className="text-gray-300 mb-6">
                    의뢰인은 개발하고 싶은 아이디어를 간단히 말로 전달하기만 하면 됩니다. 복잡한 기획 문서나 전문 지식은
                    필요 없습니다. 저희가 모든 기획을 대신합니다.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">간편한 시작</span>
                    <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">기획 부담 제로</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-amber-600 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">2</span>
                  </div>
                </div>

                <div className="flex-grow">
                  <h2 className="text-2xl font-semibold mb-4 text-amber-400">프로토타입 구현 및 수정 (1주일 이내)</h2>
                  <p className="text-gray-300 mb-6">
                    전달받은 아이디어를 바탕으로 저희가 프로토타입을 빠르게 구현해 제공합니다. 이를 확인한 후 수정
                    사항을 말씀해 주시면 훨씬 편하고 쉽게 반영할 수 있습니다.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">빠른 구현</span>
                    <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">쉬운 피드백</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-green-600 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">3</span>
                  </div>
                </div>

                <div className="flex-grow">
                  <h2 className="text-2xl font-semibold mb-4 text-green-400">
                    MVP (Minimum Viable Product, 최소 기능 제품) (3개월 내 완성)
                  </h2>
                  <p className="text-gray-300 mb-6">
                    3개월 안에 사용 가능한 MVP 제품을 완성해 드립니다. 이 제품으로 바로 운영을 시작하실 수 있습니다.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">신속한 개발</span>
                    <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">즉시 운영 가능</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-purple-600 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">4</span>
                  </div>
                </div>

                <div className="flex-grow">
                  <h2 className="text-2xl font-semibold mb-4 text-purple-400">피드백 및 수정 (9개월간 자유롭게)</h2>
                  <p className="text-gray-300 mb-6">
                    MVP 제품을 운영하며 의뢰인이 직접 사용해 본 후, 9개월 동안 원하는 대로 수정 요청을 할 수 있습니다.
                    이 과정에서 저희는 의뢰인의 피드백을 반영해 제품을 지속적으로 개선합니다.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">무제한 수정</span>
                    <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">지속적 개선</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-pink-600 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">5</span>
                  </div>
                </div>

                <div className="flex-grow">
                  <h2 className="text-2xl font-semibold mb-4 text-pink-400">최종 제품 출시</h2>
                  <p className="text-gray-300 mb-6">
                    9개월간의 수정 과정을 거쳐, 충분한 피드백을 반영한 완성도 높은 최종 제품을 제공합니다.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">높은 완성도</span>
                    <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">사업 즉시 활용</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 기존 의뢰 방식의 문제점 섹션 */}
        <section className="min-h-screen flex flex-col justify-center py-20">
          <h2 className="text-3xl font-bold mb-6 text-red-400">기존 의뢰 방식의 문제점</h2>
          <p className="text-gray-300 mb-8">
            기존 외주 개발 방식은 의뢰인에게 불편함과 비효율성을 초래하는 경우가 많습니다. 주요 문제점은 다음과
            같습니다:
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-red-400">의뢰인의 기획 부담</h3>
              <p className="text-gray-300">
                개발에 대한 전문 지식이 없는 의뢰인이 기획을 한다는 것은 사실상 불가능에 가깝습니다. 의뢰인이 기획안을
                작성하더라도 완성도가 높기 어렵습니다.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-red-400">수정의 부담</h3>
              <p className="text-gray-300">
                외주 개발처에 수정 요청을 할 때마다 불만이나 추가 비용 요구를 마주하기 쉽습니다. 하지만 충분한 기간 동안
                자유롭게 수정할 수 있어야 완성도 높은 제품이 만들어집니다.
              </p>
            </div>
          </div>
        </section>

        {/* 거북닷컴의 차별적인 개발 방식 섹션 */}
        <section className="min-h-screen flex flex-col justify-center py-20">
          <h2 className="text-3xl font-bold mb-6 text-green-400">거북닷컴의 차별적인 개발 방식</h2>
          <p className="text-gray-300 mb-8">
            저희는 기존 방식의 문제점을 해결하고, 의뢰인 중심의 유연한 개발 과정을 제공합니다. 개선된 방식과 그 장점은
            다음과 같습니다:
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-green-400">아이디어 중심의 기획</h3>
              <p className="text-gray-300">
                의뢰인은 아이디어만 제공하면 됩니다. 기획은 저희 전문 팀이 맡아 진행하므로 의뢰인의 부담이 크게
                줄어듭니다.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-green-400">시제품을 통한 실질적 피드백</h3>
              <p className="text-gray-300">
                1주일 내 제공되는 프로토타입을 통해 의뢰인은 아이디어를 구체적으로 확인하고, 3개월 내 완성된 MVP를
                운영하며 실질적인 요구사항을 파악할 수 있습니다.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-green-400">9개월간 무제한 수정</h3>
              <p className="text-gray-300">
                MVP 완성 후 9개월 동안 의뢰인이 원하는 대로 수정 요청을 할 수 있습니다. 초기 기획의 부족한 점을 보완하며
                점진적으로 완성도를 높여가며, 의뢰인의 비전을 정확히 반영한 제품을 완성합니다.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-green-400">완성도 높은 최종 제품</h3>
              <p className="text-gray-300">
                단순히 MVP 수준을 넘어, 9개월간의 피드백과 수정을 통해 사업에 바로 활용 가능한 완성도 높은 제품을
                제공합니다.
              </p>
            </div>
          </div>
        </section>

        {/* 비용에 대한 우려와 답변 섹션 */}
        <section className="min-h-screen flex flex-col justify-center py-20">
          <h2 className="text-3xl font-bold mb-6 text-amber-400">비용에 대한 우려와 답변</h2>
          <p className="text-gray-300 mb-8">
            "이렇게 유연한 방식이면 비용이 비싸지 않냐?"는 질문이 생길 수 있습니다. 하지만 걱정하지 않으셔도 됩니다.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">합리적인 비용</h3>
              <p className="text-gray-300">
                저희 개발 단가는 <span className="font-bold text-amber-300">시중가의 평균가</span>로 책정되어 있습니다.
                추가 수정에 대한 별도 비용 없이 1년간의 모든 과정을 이 가격에 포함합니다.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">비용 효율성</h3>
              <p className="text-gray-300">
                초기 기획 부담을 줄이고, 수정 과정에서 추가 비용이 발생하지 않으며, 최종적으로 높은 완성도의 제품을
                제공하므로 비용 대비 효율이 뛰어납니다.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4 text-amber-400">저렴한 유지보수 비용</h3>
              <p className="text-gray-300">
                저희는 의뢰인의 자본이 투입된 제품이 사장되는 것을 원하지 않습니다. 이를 위해 유지보수 비용을 최저로
                책정하여 제품이 오랫동안 업데이트되고 안정적으로 운영될 수 있도록 지원합니다.
              </p>
            </div>
          </div>
        </section>

        {/* 왜 거북닷컴을 선택해야 할까요? 섹션 */}
        <section className="min-h-screen flex flex-col justify-center py-20">
          <h2 className="text-3xl font-bold mb-6 text-blue-400">왜 거북닷컴을 선택해야 할까요?</h2>
          <p className="text-gray-300 mb-8">저희 거북닷컴의 개발 방식은 의뢰인의 편의를 최우선으로 고려합니다:</p>

          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">✓</span>
                <p className="text-gray-300">개발 전문 지식이 없어도 아이디어만 있으면 시작 가능</p>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">✓</span>
                <p className="text-gray-300">빠른 프로토타입과 MVP 개발로 아이디어를 구체화</p>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">✓</span>
                <p className="text-gray-300">유연한 수정 과정으로 완성도 높은 결과물 보장</p>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">✓</span>
                <p className="text-gray-300">평균적인 비용으로 높은 만족도 제공</p>
              </li>
            </ul>

            <p className="text-gray-300 mt-6">
              기존 외주 방식의 불편함을 겪으셨다면, 저희와 함께 부담 없이 아이디어를 현실로 만들어 보세요. 의뢰인의
              비전을 최우선으로 생각하는 거북닷컴이 최적의 파트너가 되겠습니다!
            </p>
          </div>
        </section>

        {/* CTA 섹션 */}
        <section className="min-h-screen flex flex-col justify-center py-20">
          <h2 className="text-3xl font-bold mb-6">지금 바로 시작하세요</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            아이디어만 있으시다면, 거북닷컴과 함께 완성도 높은 제품을 만들어보세요.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            무료 상담 문의하기
          </a>
        </section>
      </div>
    </div>
  )
}

