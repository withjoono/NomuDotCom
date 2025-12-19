"use client"

import { motion } from 'framer-motion'
import { Check, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import type { DesignTier } from '@/types/estimate'
import { DESIGN_TIERS, ADDITIONAL_COSTS } from '@/lib/estimate/pricing-data'
import { formatPrice } from '@/lib/estimate/calculator'

interface DesignStepProps {
  designTier: DesignTier
  pageCount: number
  basePages: number
  onDesignChange: (tier: DesignTier) => void
  onPageCountChange: (count: number) => void
}

const tierOrder: DesignTier[] = ['basic', 'standard', 'premium']

export default function DesignStep({
  designTier,
  pageCount,
  basePages,
  onDesignChange,
  onPageCountChange,
}: DesignStepProps) {
  const extraPages = Math.max(0, pageCount - basePages)
  const extraPageCost = extraPages * ADDITIONAL_COSTS.extraPagePrice

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          디자인 등급과 페이지 수를 선택해주세요
        </h2>
        <p className="text-gray-400">
          디자인 등급에 따라 전체 비용에 배수가 적용됩니다
        </p>
      </div>

      {/* 디자인 등급 선택 */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">디자인 등급</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tierOrder.map((tierId, index) => {
            const tier = DESIGN_TIERS[tierId]
            const isSelected = designTier === tierId

            return (
              <motion.button
                key={tierId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onDesignChange(tierId)}
                className={`
                  relative p-6 rounded-xl text-left transition-all duration-200
                  border-2 hover:scale-[1.02]
                  ${isSelected
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-white/10 bg-white/5 hover:border-white/30'
                  }
                `}
              >
                {/* 선택 체크마크 */}
                {isSelected && (
                  <div className="absolute top-4 right-4 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}

                {/* 타이틀 & 배수 */}
                <div className="flex items-center gap-3 mb-3">
                  <h4 className="text-lg font-semibold">{tier.name}</h4>
                  <span className={`
                    px-2 py-1 rounded text-sm font-medium
                    ${tierId === 'basic' ? 'bg-gray-500/20 text-gray-400' :
                      tierId === 'standard' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-purple-500/20 text-purple-400'}
                  `}>
                    ×{tier.multiplier}
                  </span>
                </div>

                {/* 설명 */}
                <p className="text-sm text-gray-400 mb-4">{tier.description}</p>

                {/* 포함 항목 */}
                <div className="space-y-1">
                  {tier.includes.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-500">
                      <Check className="w-3 h-3 text-green-500" />
                      {item}
                    </div>
                  ))}
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* 페이지 수 선택 */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">페이지 수</h3>
        <div className="bg-white/5 rounded-xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400">기본 포함: {basePages}페이지</p>
              {extraPages > 0 && (
                <p className="text-sm text-blue-400">
                  추가: {extraPages}페이지 (+{formatPrice(extraPageCost)}원)
                </p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => onPageCountChange(Math.max(1, pageCount - 1))}
                disabled={pageCount <= 1}
                className="h-8 w-8"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-2xl font-bold w-16 text-center">{pageCount}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => onPageCountChange(Math.min(100, pageCount + 1))}
                disabled={pageCount >= 100}
                className="h-8 w-8"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* 슬라이더 */}
          <Slider
            value={[pageCount]}
            onValueChange={([value]) => onPageCountChange(value)}
            min={1}
            max={50}
            step={1}
            className="mt-4"
          />

          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>1페이지</span>
            <span>50페이지</span>
          </div>

          {/* 추가 비용 안내 */}
          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="text-xs text-gray-500">
              * 기본 {basePages}페이지가 포함되며, 추가 페이지당 {formatPrice(ADDITIONAL_COSTS.extraPagePrice)}원이 부과됩니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
