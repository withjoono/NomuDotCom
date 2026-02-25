'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Navigation from '@/components/navigation'
import { AIEstimateChat } from '@/components/estimate/ai-estimate-chat'
import { LiveEstimateCard } from '@/components/estimate/live-estimate-card'
import { useEstimateConversationStore } from '@/stores/estimate-conversation-store'

export default function EstimatePage() {
  const { reset } = useEstimateConversationStore()

  // 페이지 언마운트 시 상태 유지 (새로고침 시에만 초기화)
  useEffect(() => {
    // 세션 스토리지로 새로고침 감지
    const isReload = sessionStorage.getItem('estimate-session')
    if (!isReload) {
      sessionStorage.setItem('estimate-session', 'active')
    }

    return () => {
      // 컴포넌트 언마운트 시에는 상태 유지
    }
  }, [reset])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* 헤더 영역 */}
      <div className="pt-20 pb-6 border-b bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h1 className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-transparent bg-clip-text">
              AI 견적 상담
            </h1>
            <p className="text-muted-foreground text-sm md:text-base">
              프로젝트에 대해 이야기해 주세요. AI가 맞춤 견적을 안내해 드립니다.
            </p>
          </motion.div>
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-220px)] min-h-[500px]">
            {/* 채팅 영역 (2/3) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 bg-card border rounded-xl shadow-sm overflow-hidden"
            >
              <AIEstimateChat />
            </motion.div>

            {/* 견적 카드 영역 (1/3) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="sticky top-24">
                <LiveEstimateCard />
              </div>
            </motion.div>
          </div>

          {/* 모바일에서 견적 카드 하단에 표시 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:hidden mt-6"
          >
            <LiveEstimateCard />
          </motion.div>
        </div>
      </div>

      {/* 푸터 안내 */}
      <div className="container mx-auto px-4 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center text-xs text-muted-foreground">
            <p>
              AI 견적은 참고용이며, 실제 견적은 상담 후 확정됩니다.
            </p>
            <p className="mt-1">
              문의: contact@geobuk.com | 02-1234-5678
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
