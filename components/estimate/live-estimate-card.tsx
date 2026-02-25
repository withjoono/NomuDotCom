'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  Calculator,
  Calendar,
  Layers,
  Palette,
  Clock,
  CheckCircle2,
  Circle,
} from 'lucide-react'
import { useEstimateConversationStore, getPhaseDescription } from '@/stores/estimate-conversation-store'
import { PROJECT_BASE_PRICES } from '@/lib/ai/prompts/guided-conversation'
import { cn } from '@/lib/utils'

// 숫자 애니메이션 컴포넌트
function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="tabular-nums"
    >
      {value.toLocaleString()}{suffix}
    </motion.span>
  )
}

// 단계 체크리스트
function PhaseChecklist() {
  const { phase } = useEstimateConversationStore()

  const phases = [
    { id: 'greeting', label: '프로젝트 소개' },
    { id: 'understanding', label: '요구사항 파악' },
    { id: 'recommending', label: '기능 추천' },
    { id: 'design', label: '디자인 선택' },
    { id: 'timeline', label: '일정 확인' },
    { id: 'finalizing', label: '최종 검토' },
    { id: 'contact', label: '연락처 입력' },
    { id: 'complete', label: '견적 완료' },
  ]

  const currentIndex = phases.findIndex((p) => p.id === phase)

  return (
    <div className="space-y-2">
      {phases.map((p, index) => {
        const isCompleted = index < currentIndex
        const isCurrent = index === currentIndex
        const isPending = index > currentIndex

        return (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              'flex items-center gap-2 text-sm',
              isCompleted && 'text-emerald-600',
              isCurrent && 'text-foreground font-medium',
              isPending && 'text-muted-foreground'
            )}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : isCurrent ? (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Circle className="w-4 h-4 fill-primary text-primary" />
              </motion.div>
            ) : (
              <Circle className="w-4 h-4" />
            )}
            <span>{p.label}</span>
          </motion.div>
        )
      })}
    </div>
  )
}

// 메인 견적 카드
export function LiveEstimateCard() {
  const { phase, extractedData, currentEstimate } = useEstimateConversationStore()

  // 프로젝트 유형 이름 가져오기
  const projectTypeName = extractedData.projectType
    ? PROJECT_BASE_PRICES[extractedData.projectType]?.name || extractedData.projectType
    : null

  // 디자인 등급 이름
  const designTierNames = {
    basic: '기본',
    standard: '표준',
    premium: '프리미엄',
  }

  // 긴급도 이름
  const urgencyNames = {
    normal: '일반',
    urgent: '긴급',
    flexible: '유연',
  }

  const hasEstimate = currentEstimate !== null

  return (
    <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
      {/* 헤더 */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3">
        <div className="flex items-center gap-2 text-white">
          <Calculator className="w-5 h-5" />
          <h3 className="font-semibold">실시간 견적</h3>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* 현재 단계 */}
        <div className="text-center pb-4 border-b">
          <p className="text-xs text-muted-foreground mb-1">현재 단계</p>
          <p className="font-medium text-lg">{getPhaseDescription(phase)}</p>
        </div>

        {/* 프로젝트 정보 */}
        <AnimatePresence mode="wait">
          {projectTypeName && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2 text-sm">
                <Layers className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">프로젝트:</span>
                <span className="font-medium">{projectTypeName}</span>
              </div>

              {extractedData.features.length > 0 && (
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">기능:</span>
                    <span className="font-medium ml-1">
                      {extractedData.features.length}개 선택
                    </span>
                  </div>
                </div>
              )}

              {extractedData.designTier && (
                <div className="flex items-center gap-2 text-sm">
                  <Palette className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">디자인:</span>
                  <span className="font-medium">
                    {designTierNames[extractedData.designTier]}
                  </span>
                </div>
              )}

              {extractedData.urgency && (
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">일정:</span>
                  <span className="font-medium">
                    {urgencyNames[extractedData.urgency]}
                  </span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* 견적 금액 */}
        <AnimatePresence mode="wait">
          {hasEstimate ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 rounded-lg p-4 space-y-3"
            >
              {/* 예상 기간 */}
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  예상 기간
                </span>
                <span className="font-semibold">
                  <AnimatedNumber value={currentEstimate.estimatedDays} suffix="일" />
                </span>
              </div>

              {/* 구분선 */}
              <div className="border-t border-emerald-200 dark:border-emerald-800" />

              {/* 금액 상세 */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">기본 금액</span>
                  <span>
                    <AnimatedNumber value={currentEstimate.basePrice} />원
                  </span>
                </div>
                {currentEstimate.featuresPrice > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">추가 기능</span>
                    <span>
                      +<AnimatedNumber value={currentEstimate.featuresPrice} />원
                    </span>
                  </div>
                )}
                {currentEstimate.designMultiplier !== 1 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">디자인 배율</span>
                    <span>×{currentEstimate.designMultiplier}</span>
                  </div>
                )}
                {currentEstimate.urgencyMultiplier !== 1 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">일정 배율</span>
                    <span>×{currentEstimate.urgencyMultiplier}</span>
                  </div>
                )}
              </div>

              {/* 구분선 */}
              <div className="border-t border-emerald-200 dark:border-emerald-800" />

              {/* 총 금액 */}
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">총 금액</span>
                  <span className="font-semibold">
                    <AnimatedNumber value={currentEstimate.totalPrice} />원
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">VAT 포함</span>
                  <span className="text-xl font-bold text-emerald-600">
                    <AnimatedNumber value={currentEstimate.totalPriceWithVat} />원
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-muted/50 rounded-lg p-4 text-center"
            >
              <Calculator className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">
                대화를 진행하면
                <br />
                실시간으로 견적이 계산됩니다
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 단계 체크리스트 */}
        <div className="pt-4 border-t">
          <p className="text-xs text-muted-foreground mb-3">진행 단계</p>
          <PhaseChecklist />
        </div>
      </div>
    </div>
  )
}
