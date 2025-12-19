import type {
  EstimateInput,
  EstimateResult,
  EstimateDetailItem,
  PriceBreakdown,
  TimelineBreakdown,
} from '@/types/estimate'
import {
  PROJECT_TYPES,
  DESIGN_TIERS,
  URGENCY_OPTIONS,
  MAINTENANCE_OPTIONS,
  HOSTING_OPTIONS,
  ADDITIONAL_COSTS,
} from './pricing-data'

// 견적 번호 생성
export function generateEstimateNumber(): string {
  const now = new Date()
  const year = now.getFullYear()
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `EST-${year}-${random}`
}

// 견적 계산 함수
export function calculateEstimate(input: EstimateInput): EstimateResult {
  const project = PROJECT_TYPES[input.projectType]
  const designTier = DESIGN_TIERS[input.designTier]
  const urgency = URGENCY_OPTIONS[input.urgency]
  const maintenance = MAINTENANCE_OPTIONS[input.maintenance]
  const hosting = HOSTING_OPTIONS[input.hosting]

  const details: EstimateDetailItem[] = []

  // 1. 기본 가격
  const basePrice = project.basePrice
  details.push({
    category: '기본 개발',
    name: project.name,
    description: project.description,
    price: basePrice,
    days: project.baseDays,
  })

  // 2. 추가 기능 비용
  let featurePrice = 0
  let featureDays = 0
  input.features.forEach((feature) => {
    featurePrice += feature.price
    featureDays += feature.days
    details.push({
      category: '추가 기능',
      name: feature.name,
      price: feature.price,
      days: feature.days,
    })
  })

  // 3. 추가 페이지 비용
  const extraPages = Math.max(0, input.pageCount - project.basePages)
  const extraPagePrice = extraPages * ADDITIONAL_COSTS.extraPagePrice
  const extraPageDays = extraPages * ADDITIONAL_COSTS.extraPageDays
  if (extraPages > 0) {
    details.push({
      category: '추가 페이지',
      name: `추가 페이지 (${extraPages}개)`,
      description: `기본 ${project.basePages}페이지 초과`,
      price: extraPagePrice,
      days: extraPageDays,
      quantity: extraPages,
    })
  }

  // 4. 디자인 등급 (배수 적용)
  const designMultiplier = designTier.multiplier
  if (designMultiplier !== 1.0) {
    details.push({
      category: '디자인',
      name: `${designTier.name} 디자인`,
      description: designTier.description,
      price: 0, // 배수로 적용되므로 별도 금액 없음
    })
  }

  // 5. 긴급도 (배수 적용)
  const urgencyMultiplier = urgency.multiplier
  if (urgencyMultiplier !== 1.0) {
    details.push({
      category: '긴급 개발',
      name: urgency.label,
      description: urgency.description,
      price: 0, // 배수로 적용되므로 별도 금액 없음
    })
  }

  // 6. 소계 계산 (디자인 배수 적용)
  const subtotal = (basePrice + featurePrice + extraPagePrice) * designMultiplier

  // 7. 부가세 (10%)
  const vat = subtotal * ADDITIONAL_COSTS.vatRate

  // 8. 최종 금액 (긴급도 배수 적용)
  const total = Math.round((subtotal + vat) * urgencyMultiplier)

  // 9. 월간 비용
  const maintenanceMonthly = maintenance.price
  const hostingMonthly = hosting.price

  // 10. 예상 기간 계산
  const baseDays = project.baseDays
  const totalRawDays = baseDays + featureDays + extraPageDays
  // 긴급도에 따라 일정 단축 (daysReduction은 단축 비율)
  const totalDays = Math.ceil(totalRawDays * (1 - urgency.daysReduction))

  // 11. 일정 계산
  let startDate: Date | undefined
  let endDate: Date | undefined
  if (input.startDate) {
    startDate = new Date(input.startDate)
    endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + totalDays)
  }

  const breakdown: PriceBreakdown = {
    basePrice,
    featurePrice,
    extraPagePrice,
    designMultiplier,
    urgencyMultiplier,
    subtotal: Math.round(subtotal),
    vat: Math.round(vat),
    total,
    maintenanceMonthly,
    hostingMonthly,
  }

  const timeline: TimelineBreakdown = {
    baseDays,
    featureDays,
    extraPageDays,
    totalDays,
    startDate,
    endDate,
  }

  return {
    id: crypto.randomUUID(),
    estimateNumber: generateEstimateNumber(),
    breakdown,
    timeline,
    details,
    input,
    createdAt: new Date().toISOString(),
    status: 'draft',
  }
}

// 금액 포맷팅
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('ko-KR').format(price)
}

// 날짜 포맷팅
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d)
}

// 간단한 날짜 포맷팅 (YYYY.MM.DD)
export function formatDateShort(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d).replace(/\. /g, '.').replace('.', '.')
}

// 기본 입력값 생성
export function createDefaultInput(): EstimateInput {
  return {
    projectType: 'web',
    features: [],
    pageCount: 10,
    designTier: 'basic',
    urgency: 'normal',
    maintenance: 'none',
    hosting: 'none',
    startDate: undefined,
    clientInfo: undefined,
  }
}
