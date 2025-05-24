export interface EstimateResult {
  appType: 'web' | 'mobile' | 'hybrid'
  features: string[]
  design: 'basic' | 'standard' | 'premium'
  platform: 'ios' | 'android' | 'both'
  estimate: number
  timestamp: string
}

export interface EstimateComparison {
  current: EstimateResult
  previous: EstimateResult
  difference: number
  percentageChange: number
} 