// 프로젝트 유형
export type ProjectType = 'simple' | 'web' | 'mobile' | 'hybrid' | 'ai' | 'ecommerce'

// 디자인 등급
export type DesignTier = 'basic' | 'standard' | 'premium'

// 긴급도
export type Urgency = 'normal' | 'fast' | 'urgent'

// 유지보수 등급
export type MaintenanceTier = 'none' | 'basic' | 'standard' | 'premium'

// 호스팅 등급
export type HostingTier = 'none' | 'basic' | 'standard' | 'premium'

// 기능 카테고리
export type FeatureCategory =
  | 'auth'
  | 'payment'
  | 'communication'
  | 'content'
  | 'analytics'
  | 'integration'
  | 'marketing'
  | 'security'

// 프로젝트 유형 정보
export interface ProjectTypeInfo {
  id: ProjectType
  name: string
  basePrice: number
  baseDays: number
  basePages: number
  description: string
  includes: string[]
  icon: string
}

// 기능 아이템
export interface FeatureItem {
  id: string
  name: string
  price: number
  days: number
  description?: string
}

// 기능 카테고리 정보
export interface FeatureCategoryInfo {
  id: FeatureCategory
  name: string
  icon: string
  features: Record<string, FeatureItem>
}

// 디자인 등급 정보
export interface DesignTierInfo {
  id: DesignTier
  name: string
  multiplier: number
  description: string
  includes: string[]
}

// 긴급도 정보
export interface UrgencyInfo {
  id: Urgency
  label: string
  multiplier: number
  daysReduction: number
  description: string
}

// 유지보수 정보
export interface MaintenanceInfo {
  id: MaintenanceTier
  label: string
  price: number
  description?: string
}

// 호스팅 정보
export interface HostingInfo {
  id: HostingTier
  label: string
  price: number
  specs?: string
}

// 선택된 기능
export interface SelectedFeature {
  categoryId: FeatureCategory
  featureId: string
  name: string
  price: number
  days: number
}

// 클라이언트 정보
export interface ClientInfo {
  companyName?: string
  contactName: string
  email: string
  phone?: string
  projectName?: string
  projectDescription?: string
}

// 견적 입력값
export interface EstimateInput {
  projectType: ProjectType
  features: SelectedFeature[]
  pageCount: number
  designTier: DesignTier
  urgency: Urgency
  maintenance: MaintenanceTier
  hosting: HostingTier
  startDate?: Date
  clientInfo?: ClientInfo
}

// 가격 내역
export interface PriceBreakdown {
  basePrice: number
  featurePrice: number
  extraPagePrice: number
  designMultiplier: number
  urgencyMultiplier: number
  subtotal: number
  vat: number
  total: number
  maintenanceMonthly: number
  hostingMonthly: number
}

// 일정 내역
export interface TimelineBreakdown {
  baseDays: number
  featureDays: number
  extraPageDays: number
  totalDays: number
  startDate?: Date
  endDate?: Date
}

// 견적 상세 항목
export interface EstimateDetailItem {
  category: string
  name: string
  description?: string
  price: number
  days?: number
  quantity?: number
}

// 견적 결과
export interface EstimateResult {
  id?: string
  estimateNumber?: string
  breakdown: PriceBreakdown
  timeline: TimelineBreakdown
  details: EstimateDetailItem[]
  input: EstimateInput
  createdAt: string
  status?: 'draft' | 'sent' | 'viewed' | 'approved' | 'rejected'
}

// 견적 비교
export interface EstimateComparison {
  current: EstimateResult
  previous: EstimateResult
  difference: number
  percentageChange: number
}

// 견적 히스토리 아이템
export interface EstimateHistoryItem {
  id: string
  estimateNumber: string
  projectType: ProjectType
  projectTypeName: string
  total: number
  totalDays: number
  clientName?: string
  createdAt: string
}

// 위저드 단계
export type WizardStep =
  | 'project-type'
  | 'features'
  | 'design'
  | 'timeline'
  | 'client-info'
  | 'summary'

// 위저드 상태
export interface WizardState {
  currentStep: WizardStep
  input: EstimateInput
  result: EstimateResult | null
  isCalculating: boolean
  errors: Record<string, string>
}
