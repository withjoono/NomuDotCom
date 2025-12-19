"use client"

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { ProjectType } from '@/types/estimate'
import { PROJECT_TYPES } from '@/lib/estimate/pricing-data'
import { formatPrice } from '@/lib/estimate/calculator'

interface ProjectTypeStepProps {
  selectedType: ProjectType
  onSelect: (type: ProjectType) => void
}

const projectTypeOrder: ProjectType[] = ['simple', 'web', 'mobile', 'hybrid', 'ecommerce', 'ai']

export default function ProjectTypeStep({
  selectedType,
  onSelect,
}: ProjectTypeStepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          어떤 프로젝트를 진행하시나요?
        </h2>
        <p className="text-gray-400">
          프로젝트 유형에 따라 기본 가격과 포함 항목이 달라집니다
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projectTypeOrder.map((typeId, index) => {
          const type = PROJECT_TYPES[typeId]
          const isSelected = selectedType === typeId

          return (
            <motion.button
              key={typeId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onSelect(typeId)}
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

              {/* 아이콘 */}
              <div className="text-4xl mb-4">{type.icon}</div>

              {/* 타이틀 & 가격 */}
              <h3 className="text-lg font-semibold mb-1">{type.name}</h3>
              <p className="text-blue-400 font-medium mb-3">
                {formatPrice(type.basePrice)}원~
              </p>

              {/* 설명 */}
              <p className="text-sm text-gray-400 mb-4">{type.description}</p>

              {/* 포함 항목 */}
              <div className="space-y-1">
                {type.includes.slice(0, 4).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="text-blue-400">•</span>
                    {item}
                  </div>
                ))}
              </div>

              {/* 기본 정보 */}
              <div className="mt-4 pt-4 border-t border-white/10 flex justify-between text-xs text-gray-500">
                <span>기본 {type.basePages}페이지</span>
                <span>약 {type.baseDays}일</span>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
