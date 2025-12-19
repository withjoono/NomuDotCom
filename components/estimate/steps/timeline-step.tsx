"use client"

import { motion } from 'framer-motion'
import { Check, Calendar, Clock, Server, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar as CalendarUI } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import type { Urgency, MaintenanceTier, HostingTier } from '@/types/estimate'
import { URGENCY_OPTIONS, MAINTENANCE_OPTIONS, HOSTING_OPTIONS } from '@/lib/estimate/pricing-data'
import { formatPrice, formatDate } from '@/lib/estimate/calculator'

interface TimelineStepProps {
  urgency: Urgency
  maintenance: MaintenanceTier
  hosting: HostingTier
  startDate?: Date
  estimatedDays: number
  onUrgencyChange: (urgency: Urgency) => void
  onMaintenanceChange: (maintenance: MaintenanceTier) => void
  onHostingChange: (hosting: HostingTier) => void
  onStartDateChange: (date: Date | undefined) => void
}

const urgencyOrder: Urgency[] = ['normal', 'fast', 'urgent']
const maintenanceOrder: MaintenanceTier[] = ['none', 'basic', 'standard', 'premium']
const hostingOrder: HostingTier[] = ['none', 'basic', 'standard', 'premium']

export default function TimelineStep({
  urgency,
  maintenance,
  hosting,
  startDate,
  estimatedDays,
  onUrgencyChange,
  onMaintenanceChange,
  onHostingChange,
  onStartDateChange,
}: TimelineStepProps) {
  // 예상 완료일 계산
  const endDate = startDate
    ? new Date(startDate.getTime() + estimatedDays * 24 * 60 * 60 * 1000)
    : null

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          개발 일정을 선택해주세요
        </h2>
        <p className="text-gray-400">
          긴급 개발 시 추가 비용이 발생하지만 일정이 단축됩니다
        </p>
      </div>

      {/* 긴급도 선택 */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-semibold">긴급도</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {urgencyOrder.map((urgencyId, index) => {
            const option = URGENCY_OPTIONS[urgencyId]
            const isSelected = urgency === urgencyId
            const adjustedDays = Math.ceil(estimatedDays * (1 - option.daysReduction))

            return (
              <motion.button
                key={urgencyId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onUrgencyChange(urgencyId)}
                className={`
                  relative p-5 rounded-xl text-left transition-all duration-200
                  border-2 hover:scale-[1.02]
                  ${isSelected
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-white/10 bg-white/5 hover:border-white/30'
                  }
                `}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}

                <h4 className="font-semibold mb-1">{option.label}</h4>
                <p className="text-sm text-gray-400 mb-3">{option.description}</p>

                <div className="flex items-center justify-between text-sm">
                  <span className={`
                    px-2 py-1 rounded
                    ${urgencyId === 'normal' ? 'bg-gray-500/20 text-gray-400' :
                      urgencyId === 'fast' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'}
                  `}>
                    ×{option.multiplier}
                  </span>
                  <span className="text-purple-400 font-medium">
                    {adjustedDays}일
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* 시작일 선택 */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-semibold">희망 시작일 (선택)</h3>
        </div>
        <div className="bg-white/5 rounded-xl p-5 border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full md:w-auto justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  {startDate ? formatDate(startDate) : '날짜 선택'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarUI
                  mode="single"
                  selected={startDate}
                  onSelect={onStartDateChange}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            {startDate && endDate && (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-400">→</span>
                <span className="text-purple-400 font-medium">
                  예상 완료: {formatDate(endDate)}
                </span>
                <span className="text-gray-500">({estimatedDays}일)</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 유지보수 옵션 */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Wrench className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-semibold">유지보수 (선택)</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {maintenanceOrder.map((maintId) => {
            const option = MAINTENANCE_OPTIONS[maintId]
            const isSelected = maintenance === maintId

            return (
              <button
                key={maintId}
                onClick={() => onMaintenanceChange(maintId)}
                className={`
                  p-4 rounded-xl text-center transition-all duration-200
                  border-2
                  ${isSelected
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-white/10 bg-white/5 hover:border-white/30'
                  }
                `}
              >
                <p className="font-medium text-sm mb-1">{option.label}</p>
                {option.price > 0 && (
                  <p className="text-blue-400 text-xs">
                    {formatPrice(option.price)}원/월
                  </p>
                )}
                {option.description && (
                  <p className="text-xs text-gray-500 mt-1">{option.description}</p>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* 호스팅 옵션 */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Server className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-semibold">호스팅 (선택)</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {hostingOrder.map((hostId) => {
            const option = HOSTING_OPTIONS[hostId]
            const isSelected = hosting === hostId

            return (
              <button
                key={hostId}
                onClick={() => onHostingChange(hostId)}
                className={`
                  p-4 rounded-xl text-center transition-all duration-200
                  border-2
                  ${isSelected
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-white/10 bg-white/5 hover:border-white/30'
                  }
                `}
              >
                <p className="font-medium text-sm mb-1">{option.label}</p>
                {option.price > 0 && (
                  <p className="text-blue-400 text-xs">
                    {formatPrice(option.price)}원/월
                  </p>
                )}
                {option.specs && (
                  <p className="text-xs text-gray-500 mt-1">{option.specs}</p>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
