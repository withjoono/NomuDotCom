import type { Metadata } from "next"
import Link from "next/link"
import Navigation from "@/components/navigation"
import TcoCalculator from "@/components/tco/tco-calculator"

export const metadata: Metadata = {
  title: "TCO 계산기",
  description:
    "인원 수와 검토 기간을 넣으면 근태·인사 시스템을 구독형으로 쓸 때와 자체 구축할 때의 누적 비용을 비교해 드립니다. 손익분기 시점과 산출 근거를 함께 공개합니다.",
  alternates: { canonical: "/pricing/tco" },
}

export default function TcoPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <Navigation />

      <section className="relative overflow-hidden pt-32 pb-12">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute -top-[15%] right-[5%] w-[38%] h-[38%]"
            style={{
              background:
                "radial-gradient(circle at center, rgba(59, 130, 246, 0.45) 0%, rgba(124, 58, 237, 0.3) 50%, rgba(0, 0, 0, 0) 80%)",
              filter: "blur(40px)",
            }}
          />
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <p className="text-blue-400 mb-4 text-sm tracking-widest">TOTAL COST OF OWNERSHIP</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text max-w-3xl">
            구독이 쌀까, 직접 만드는 게 쌀까
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl leading-relaxed">
            구독형은 초기 비용이 낮은 대신 인원이 늘수록 매달 비용이 따라 오릅니다. 자체 구축은 반대입니다. 그래서 답은
            회사 규모와 쓰는 기간에 따라 갈립니다.
          </p>
          <p className="text-gray-400 max-w-3xl leading-relaxed mt-4">
            조건을 넣어 보세요. 두 방식의 누적 비용이 <span className="text-white">언제 뒤집히는지</span> 보여 드립니다.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20">
        <div className="bg-amber-500/5 border border-amber-500/25 rounded-xl p-5 mb-10 max-w-4xl">
          <p className="text-amber-300/90 text-sm font-medium mb-1.5">이 계산은 참고용 추정입니다</p>
          <p className="text-gray-300 text-sm leading-relaxed">
            기본값은 일반적인 범위를 가정한 값이며 실제 견적이 아닙니다. 왼쪽 &lsquo;계산 가정값 보기&rsquo;에서 단가와
            유지보수율을 직접 바꿔 보실 수 있습니다. 실제 비용은 요구 기능과 연동 대상에 따라 크게 달라집니다.
          </p>
        </div>

        <TcoCalculator />

        <section className="mt-20 max-w-3xl">
          <h2 className="text-2xl font-bold mb-4 text-blue-400">이 계산에서 빠진 것</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            금액만 보고 결정하면 나중에 후회하는 항목들이 있습니다. 숫자에 안 잡히지만 실제로는 크게 작용합니다.
          </p>
          <ul className="flex flex-col gap-3 text-gray-400 text-sm leading-relaxed">
            <li>
              <b className="text-white">기능이 맞는가</b> — 구독형은 제공되는 설정 범위 안에서만 쓸 수 있습니다. 교대제
              정산이나 사내 결재 흐름이 특이하면 애초에 맞출 수 없는 경우가 있습니다.
            </li>
            <li>
              <b className="text-white">데이터를 가져올 수 있는가</b> — 몇 년 뒤 다른 시스템으로 옮길 때 근태·급여 원본
              데이터를 어떤 형식으로 받을 수 있는지 미리 확인하세요.
            </li>
            <li>
              <b className="text-white">법 개정 대응 속도</b> — 요율이나 조항이 바뀔 때 얼마나 빨리 반영되는지가 노무
              시스템에서는 기능 개수보다 중요합니다.
            </li>
            <li>
              <b className="text-white">내부 운영 인건비</b> — 어느 쪽이든 담당자의 시간이 들어갑니다. 이 계산에는
              포함돼 있지 않습니다.
            </li>
          </ul>
        </section>

        <section className="mt-16 text-center">
          <h2 className="text-3xl font-bold mb-6">숫자보다 범위를 먼저 잡는 게 빠릅니다</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            어떤 기능이 꼭 필요한지 정리되면 비용은 자연히 좁혀집니다. 기획 문서 없이 지금 겪는 문제만 말씀해 주세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/estimate"
              className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
            >
              AI 견적 상담
            </Link>
            <Link
              href="/pricing"
              className="inline-block border border-white/20 hover:border-white/50 text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
            >
              서비스별 가격 보기
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
