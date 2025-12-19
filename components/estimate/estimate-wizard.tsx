"use client"

import { useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import type {
  WizardStep,
  EstimateInput,
  EstimateResult,
  SelectedFeature,
  ClientInfo,
  ProjectType,
  DesignTier,
  Urgency,
  MaintenanceTier,
  HostingTier,
} from '@/types/estimate'
import { WIZARD_STEPS } from '@/lib/estimate/pricing-data'
import { calculateEstimate, createDefaultInput } from '@/lib/estimate/calculator'

import ProjectTypeStep from './steps/project-type-step'
import FeaturesStep from './steps/features-step'
import DesignStep from './steps/design-step'
import TimelineStep from './steps/timeline-step'
import ClientInfoStep from './steps/client-info-step'
import SummaryStep from './steps/summary-step'

const stepOrder: WizardStep[] = [
  'project-type',
  'features',
  'design',
  'timeline',
  'client-info',
  'summary',
]

export default function EstimateWizard() {
  const [currentStep, setCurrentStep] = useState<WizardStep>('project-type')
  const [input, setInput] = useState<EstimateInput>(createDefaultInput())
  const [result, setResult] = useState<EstimateResult | null>(null)

  const currentStepIndex = stepOrder.indexOf(currentStep)

  // 실시간 견적 계산
  const liveResult = useMemo(() => {
    return calculateEstimate(input)
  }, [input])

  // 입력값 업데이트 함수들
  const updateProjectType = useCallback((projectType: ProjectType) => {
    setInput((prev) => ({ ...prev, projectType }))
  }, [])

  const updateFeatures = useCallback((features: SelectedFeature[]) => {
    setInput((prev) => ({ ...prev, features }))
  }, [])

  const updateDesignTier = useCallback((designTier: DesignTier) => {
    setInput((prev) => ({ ...prev, designTier }))
  }, [])

  const updatePageCount = useCallback((pageCount: number) => {
    setInput((prev) => ({ ...prev, pageCount }))
  }, [])

  const updateUrgency = useCallback((urgency: Urgency) => {
    setInput((prev) => ({ ...prev, urgency }))
  }, [])

  const updateMaintenance = useCallback((maintenance: MaintenanceTier) => {
    setInput((prev) => ({ ...prev, maintenance }))
  }, [])

  const updateHosting = useCallback((hosting: HostingTier) => {
    setInput((prev) => ({ ...prev, hosting }))
  }, [])

  const updateStartDate = useCallback((startDate: Date | undefined) => {
    setInput((prev) => ({ ...prev, startDate }))
  }, [])

  const updateClientInfo = useCallback((clientInfo: ClientInfo | undefined) => {
    setInput((prev) => ({ ...prev, clientInfo }))
  }, [])

  // 네비게이션
  const handleNext = useCallback(() => {
    const nextIndex = currentStepIndex + 1
    if (nextIndex < stepOrder.length) {
      setCurrentStep(stepOrder[nextIndex])
    }
    if (nextIndex === stepOrder.length - 1) {
      // 마지막 단계로 이동 시 최종 계산
      setResult(calculateEstimate(input))
    }
  }, [currentStepIndex, input])

  const handleBack = useCallback(() => {
    const prevIndex = currentStepIndex - 1
    if (prevIndex >= 0) {
      setCurrentStep(stepOrder[prevIndex])
    }
  }, [currentStepIndex])

  const handleReset = useCallback(() => {
    setCurrentStep('project-type')
    setInput(createDefaultInput())
    setResult(null)
  }, [])

  const handleGoToStep = useCallback((step: WizardStep) => {
    const targetIndex = stepOrder.indexOf(step)
    if (targetIndex <= currentStepIndex) {
      setCurrentStep(step)
    }
  }, [currentStepIndex])

  // 현재 단계 렌더링
  const renderStep = () => {
    switch (currentStep) {
      case 'project-type':
        return (
          <ProjectTypeStep
            selectedType={input.projectType}
            onSelect={updateProjectType}
          />
        )
      case 'features':
        return (
          <FeaturesStep
            selectedFeatures={input.features}
            onUpdate={updateFeatures}
          />
        )
      case 'design':
        return (
          <DesignStep
            designTier={input.designTier}
            pageCount={input.pageCount}
            basePages={liveResult.input.projectType === 'simple' ? 5 : liveResult.input.projectType === 'ecommerce' ? 25 : 10}
            onDesignChange={updateDesignTier}
            onPageCountChange={updatePageCount}
          />
        )
      case 'timeline':
        return (
          <TimelineStep
            urgency={input.urgency}
            maintenance={input.maintenance}
            hosting={input.hosting}
            startDate={input.startDate}
            estimatedDays={liveResult.timeline.totalDays}
            onUrgencyChange={updateUrgency}
            onMaintenanceChange={updateMaintenance}
            onHostingChange={updateHosting}
            onStartDateChange={updateStartDate}
          />
        )
      case 'client-info':
        return (
          <ClientInfoStep
            clientInfo={input.clientInfo}
            onUpdate={updateClientInfo}
          />
        )
      case 'summary':
        return (
          <SummaryStep
            result={result || liveResult}
            onReset={handleReset}
          />
        )
    }
  }

  return (
    <div className="space-y-8">
      {/* 진행 표시 */}
      <div className="flex justify-center">
        <div className="flex items-center gap-2 md:gap-4">
          {WIZARD_STEPS.map((step, index) => {
            const isCompleted = index < currentStepIndex
            const isCurrent = step.id === currentStep
            const isClickable = index <= currentStepIndex

            return (
              <div key={step.id} className="flex items-center">
                <button
                  onClick={() => isClickable && handleGoToStep(step.id as WizardStep)}
                  disabled={!isClickable}
                  className={`
                    relative flex flex-col items-center gap-1 transition-all duration-200
                    ${isClickable ? 'cursor-pointer' : 'cursor-not-allowed'}
                  `}
                >
                  <div
                    className={`
                      w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center
                      transition-all duration-300 font-medium text-sm
                      ${isCompleted
                        ? 'bg-green-500 text-white'
                        : isCurrent
                          ? 'bg-blue-500 text-white ring-4 ring-blue-500/30'
                          : 'bg-white/10 text-gray-400'
                      }
                    `}
                  >
                    {isCompleted ? (
                      <Check className="w-4 h-4 md:w-5 md:h-5" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span
                    className={`
                      text-xs hidden md:block transition-colors
                      ${isCurrent ? 'text-blue-400' : 'text-gray-500'}
                    `}
                  >
                    {step.shortLabel}
                  </span>
                </button>
                {index < WIZARD_STEPS.length - 1 && (
                  <div
                    className={`
                      w-8 md:w-16 h-0.5 mx-1 md:mx-2 transition-colors duration-300
                      ${index < currentStepIndex ? 'bg-green-500' : 'bg-white/10'}
                    `}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* 현재 단계 타이틀 (모바일) */}
      <div className="md:hidden text-center">
        <span className="text-sm text-gray-400">
          {WIZARD_STEPS[currentStepIndex].label}
        </span>
      </div>

      {/* 단계 컨텐츠 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="min-h-[400px]"
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>

      {/* 실시간 견적 요약 */}
      {currentStep !== 'summary' && (
        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-4 md:p-6 border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-sm text-gray-400">예상 견적</p>
              <p className="text-2xl md:text-3xl font-bold text-blue-400">
                ₩{new Intl.NumberFormat('ko-KR').format(liveResult.breakdown.total)}
                <span className="text-sm font-normal text-gray-400 ml-2">(VAT 포함)</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">예상 기간</p>
              <p className="text-xl md:text-2xl font-semibold text-purple-400">
                {liveResult.timeline.totalDays}일
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 네비게이션 버튼 */}
      <div className="flex justify-between items-center pt-4">
        {currentStepIndex > 0 && currentStep !== 'summary' ? (
          <Button
            variant="outline"
            onClick={handleBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            이전
          </Button>
        ) : (
          <div />
        )}

        {currentStep !== 'summary' && (
          <Button
            onClick={handleNext}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600"
          >
            {currentStepIndex === stepOrder.length - 2 ? '견적 확인' : '다음'}
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
