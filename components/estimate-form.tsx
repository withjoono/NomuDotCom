"use client"

import { useState } from 'react'
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowRight, ArrowLeft } from "lucide-react"

const PROJECT_TYPES = [
  {
    id: 'web',
    name: '웹앱 개발',
    basePrice: 1700000,
    description: '반응형 웹 애플리케이션 개발',
    features: ['반응형 디자인', '관리자 페이지', '데이터베이스 연동']
  },
  {
    id: 'mobile',
    name: '모바일앱 개발',
    basePrice: 3300000,
    description: 'iOS/Android 네이티브 앱 개발',
    features: ['iOS/Android 지원', '푸시 알림', '오프라인 지원']
  },
  {
    id: 'ai',
    name: 'AI 솔루션',
    basePrice: 16700000,
    description: 'AI 기반 맞춤형 솔루션',
    features: ['머신러닝 모델', '데이터 분석', '자동화 시스템']
  },
  {
    id: 'simple',
    name: '단순 홈페이지',
    basePrice: 500000,
    description: '기업 소개형 홈페이지',
    features: ['반응형 디자인', '기본 SEO', '문의 양식']
  }
]

const ADDITIONAL_FEATURES = [
  { id: 'auth', name: '회원가입/로그인', price: 300000 },
  { id: 'payment', name: '결제 시스템', price: 500000 },
  { id: 'chat', name: '실시간 채팅', price: 400000 },
  { id: 'admin', name: '관리자 페이지', price: 300000 },
  { id: 'api', name: 'API 연동', price: 200000 },
  { id: 'seo', name: 'SEO 최적화', price: 200000 }
]

type Step = 'project-type' | 'pages' | 'features' | 'summary'

export default function EstimateForm() {
  const [currentStep, setCurrentStep] = useState<Step>('project-type')
  const [selectedType, setSelectedType] = useState('web')
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [pageCount, setPageCount] = useState(5)

  const calculateTotal = () => {
    const baseProject = PROJECT_TYPES.find(p => p.id === selectedType)
    if (!baseProject) return { total: 0, details: [] }

    const details = []
    let total = baseProject.basePrice
    details.push({
      name: `${baseProject.name} 기본 가격`,
      price: baseProject.basePrice
    })

    // 추가 기능 비용
    selectedFeatures.forEach(featureId => {
      const feature = ADDITIONAL_FEATURES.find(f => f.id === featureId)
      if (feature) {
        total += feature.price
        details.push({
          name: feature.name,
          price: feature.price
        })
      }
    })

    // 페이지 수에 따른 추가 비용
    if (selectedType !== 'simple') {
      const extraPages = Math.max(0, pageCount - 5)
      const extraPagesCost = extraPages * 150000
      if (extraPagesCost > 0) {
        total += extraPagesCost
        details.push({
          name: `추가 페이지 (${extraPages}개)`,
          price: extraPagesCost
        })
      }
    }

    return { total, details }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR').format(price)
  }

  const handleNext = () => {
    switch (currentStep) {
      case 'project-type':
        setCurrentStep('pages')
        break
      case 'pages':
        setCurrentStep('features')
        break
      case 'features':
        setCurrentStep('summary')
        break
    }
  }

  const handleBack = () => {
    switch (currentStep) {
      case 'pages':
        setCurrentStep('project-type')
        break
      case 'features':
        setCurrentStep('pages')
        break
      case 'summary':
        setCurrentStep('features')
        break
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 'project-type':
        return (
          <div className="space-y-8">
            <h3 className="text-xl font-semibold mb-4">프로젝트 유형 선택</h3>
            <RadioGroup value={selectedType} onValueChange={setSelectedType} className="grid gap-4">
              {PROJECT_TYPES.map((type) => (
                <div key={type.id} className="flex items-start space-x-3">
                  <RadioGroupItem value={type.id} id={type.id} />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor={type.id} className="text-lg font-medium">
                      {type.name} - {formatPrice(type.basePrice)}원
                    </Label>
                    <p className="text-sm text-gray-400">{type.description}</p>
                    <ul className="text-sm text-gray-400">
                      {type.features.map((feature, index) => (
                        <li key={index}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </RadioGroup>
          </div>
        )

      case 'pages':
        return (
          <div className="space-y-8">
            <h3 className="text-xl font-semibold mb-4">페이지 수 선택</h3>
            <div className="flex items-center space-x-4">
              <Input
                type="number"
                min="1"
                value={pageCount}
                onChange={(e) => setPageCount(parseInt(e.target.value) || 1)}
                className="w-32"
              />
              <span className="text-gray-400">페이지</span>
            </div>
            <p className="text-sm text-gray-400">
              * 기본 5페이지가 포함되며, 추가 페이지당 15만원이 부과됩니다.
            </p>
          </div>
        )

      case 'features':
        return (
          <div className="space-y-8">
            <h3 className="text-xl font-semibold mb-4">추가 기능 선택</h3>
            <div className="grid gap-4">
              {ADDITIONAL_FEATURES.map((feature) => (
                <div key={feature.id} className="flex items-start space-x-3">
                  <Checkbox
                    id={feature.id}
                    checked={selectedFeatures.includes(feature.id)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedFeatures([...selectedFeatures, feature.id])
                      } else {
                        setSelectedFeatures(selectedFeatures.filter(id => id !== feature.id))
                      }
                    }}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor={feature.id} className="text-lg font-medium">
                      {feature.name} - {formatPrice(feature.price)}원
                    </Label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'summary':
        const { total, details } = calculateTotal()
        return (
          <div className="space-y-8">
            <h3 className="text-xl font-semibold mb-4">견적 상세 내역</h3>
            <div className="space-y-4">
              {details.map((detail, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-gray-300">{detail.name}</span>
                  <span className="text-blue-400">{formatPrice(detail.price)}원</span>
                </div>
              ))}
              <div className="flex justify-between items-center py-4 border-t border-white/20">
                <span className="text-lg font-semibold">총 견적 금액</span>
                <span className="text-2xl font-bold text-blue-400">{formatPrice(total)}원</span>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-2">
          {['project-type', 'pages', 'features', 'summary'].map((step, index) => (
            <div key={step} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep === step
                    ? 'bg-blue-500 text-white'
                    : 'bg-white/10 text-gray-400'
                }`}
              >
                {index + 1}
              </div>
              {index < 3 && (
                <div
                  className={`w-16 h-0.5 ${
                    ['project-type', 'pages', 'features'].includes(currentStep) && index < ['project-type', 'pages', 'features'].indexOf(currentStep)
                      ? 'bg-blue-500'
                      : 'bg-white/10'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {renderStep()}

      <div className="flex justify-between mt-8">
        {currentStep !== 'project-type' && (
          <Button
            variant="outline"
            onClick={handleBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            이전 단계
          </Button>
        )}
        {currentStep !== 'summary' ? (
          <Button
            onClick={handleNext}
            className="flex items-center gap-2 ml-auto"
          >
            다음 단계
            <ArrowRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 ml-auto"
          >
            새로운 견적 시작하기
          </Button>
        )}
      </div>
    </div>
  )
} 