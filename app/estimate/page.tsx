"use client"

import { useState, useCallback } from "react"
import Navigation from "@/components/navigation"
import EstimateWizard from "@/components/estimate/estimate-wizard"
import AIChatPanel from "@/components/estimate/ai-chat-panel"

export default function Estimate() {
  const [wizardContext] = useState({
    projectType: undefined as string | undefined,
    selectedFeatures: [] as string[],
    designTier: undefined as string | undefined,
  })

  // AI 추천 기능을 받았을 때 처리 (추후 위저드와 연동)
  const handleFeatureSuggestion = useCallback((features: string[]) => {
    console.log('AI suggested features:', features)
    // TODO: 위저드와 연동하여 자동으로 기능 선택
  }, [])

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <div className="min-h-screen pt-24 pb-16 container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
              소프트웨어 개발 견적 계산기
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              프로젝트 유형과 필요한 기능을 선택하면 예상 견적을 실시간으로 확인할 수 있습니다.
              <span className="block mt-2 text-sm text-blue-400">
                💬 AI 어시스턴트가 도와드립니다
              </span>
            </p>
          </div>

          <div className="bg-white/5 rounded-2xl p-6 md:p-8 lg:p-10 border border-white/10">
            <EstimateWizard />
          </div>
        </div>
      </div>

      {/* AI 채팅 패널 */}
      <AIChatPanel
        context={wizardContext}
        onFeatureSuggestion={handleFeatureSuggestion}
      />
    </div>
  )
}
