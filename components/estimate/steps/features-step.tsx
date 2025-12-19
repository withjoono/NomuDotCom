"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import type { SelectedFeature, FeatureCategory } from '@/types/estimate'
import { FEATURES } from '@/lib/estimate/pricing-data'
import { formatPrice } from '@/lib/estimate/calculator'

interface FeaturesStepProps {
  selectedFeatures: SelectedFeature[]
  onUpdate: (features: SelectedFeature[]) => void
}

const categoryOrder: FeatureCategory[] = [
  'auth',
  'payment',
  'communication',
  'content',
  'analytics',
  'integration',
  'marketing',
  'security',
]

export default function FeaturesStep({
  selectedFeatures,
  onUpdate,
}: FeaturesStepProps) {
  const [expandedCategories, setExpandedCategories] = useState<Set<FeatureCategory>>(
    new Set(['auth', 'payment'])
  )

  const toggleCategory = (categoryId: FeatureCategory) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev)
      if (next.has(categoryId)) {
        next.delete(categoryId)
      } else {
        next.add(categoryId)
      }
      return next
    })
  }

  const isFeatureSelected = (categoryId: FeatureCategory, featureId: string) => {
    return selectedFeatures.some(
      (f) => f.categoryId === categoryId && f.featureId === featureId
    )
  }

  const toggleFeature = (categoryId: FeatureCategory, featureId: string) => {
    const feature = FEATURES[categoryId].features[featureId]
    const isSelected = isFeatureSelected(categoryId, featureId)

    if (isSelected) {
      onUpdate(
        selectedFeatures.filter(
          (f) => !(f.categoryId === categoryId && f.featureId === featureId)
        )
      )
    } else {
      onUpdate([
        ...selectedFeatures,
        {
          categoryId,
          featureId,
          name: feature.name,
          price: feature.price,
          days: feature.days,
        },
      ])
    }
  }

  const getCategorySelectedCount = (categoryId: FeatureCategory) => {
    return selectedFeatures.filter((f) => f.categoryId === categoryId).length
  }

  const totalFeaturePrice = selectedFeatures.reduce((sum, f) => sum + f.price, 0)
  const totalFeatureDays = selectedFeatures.reduce((sum, f) => sum + f.days, 0)

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          필요한 기능을 선택해주세요
        </h2>
        <p className="text-gray-400">
          원하는 기능을 선택하면 견적에 자동으로 반영됩니다
        </p>
      </div>

      {/* 선택 요약 */}
      {selectedFeatures.length > 0 && (
        <div className="bg-blue-500/10 rounded-xl p-4 border border-blue-500/30">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-400">선택된 기능:</span>
            <span className="font-semibold text-blue-400">
              {selectedFeatures.length}개
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-sm text-gray-400">추가 비용:</span>
            <span className="font-semibold text-blue-400">
              +{formatPrice(totalFeaturePrice)}원
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-sm text-gray-400">추가 기간:</span>
            <span className="font-semibold text-purple-400">
              +{totalFeatureDays}일
            </span>
          </div>
        </div>
      )}

      {/* 기능 카테고리 */}
      <div className="space-y-3">
        {categoryOrder.map((categoryId, categoryIndex) => {
          const category = FEATURES[categoryId]
          const isExpanded = expandedCategories.has(categoryId)
          const selectedCount = getCategorySelectedCount(categoryId)

          return (
            <motion.div
              key={categoryId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.03 }}
              className="bg-white/5 rounded-xl border border-white/10 overflow-hidden"
            >
              {/* 카테고리 헤더 */}
              <button
                onClick={() => toggleCategory(categoryId)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category.icon}</span>
                  <span className="font-medium">{category.name}</span>
                  {selectedCount > 0 && (
                    <span className="px-2 py-0.5 bg-blue-500 rounded-full text-xs font-medium">
                      {selectedCount}
                    </span>
                  )}
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {/* 기능 목록 */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-white/10"
                  >
                    <div className="p-4 space-y-2">
                      {Object.entries(category.features).map(([featureId, feature]) => {
                        const isSelected = isFeatureSelected(categoryId, featureId)

                        return (
                          <label
                            key={featureId}
                            className={`
                              flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors
                              ${isSelected
                                ? 'bg-blue-500/20 border border-blue-500/50'
                                : 'bg-white/5 border border-transparent hover:bg-white/10'
                              }
                            `}
                          >
                            <Checkbox
                              checked={isSelected}
                              onCheckedChange={() => toggleFeature(categoryId, featureId)}
                              className="mt-0.5"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-medium">{feature.name}</span>
                                <span className="text-blue-400 font-medium whitespace-nowrap">
                                  +{formatPrice(feature.price)}원
                                </span>
                              </div>
                              {feature.description && (
                                <p className="text-sm text-gray-400 mt-0.5">
                                  {feature.description}
                                </p>
                              )}
                              <p className="text-xs text-gray-500 mt-1">
                                예상 {feature.days}일 소요
                              </p>
                            </div>
                          </label>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
