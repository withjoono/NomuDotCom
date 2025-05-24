import { EstimateResult } from "@/types/estimate"

const STORAGE_KEY = 'estimate_history'
const MAX_HISTORY = 10

export function saveEstimate(estimate: EstimateResult) {
  const history = getEstimateHistory()
  history.unshift(estimate)
  
  if (history.length > MAX_HISTORY) {
    history.pop()
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
}

export function getEstimateHistory(): EstimateResult[] {
  const history = localStorage.getItem(STORAGE_KEY)
  return history ? JSON.parse(history) : []
}

export function clearEstimateHistory() {
  localStorage.removeItem(STORAGE_KEY)
}

export function deleteEstimate(timestamp: string) {
  const history = getEstimateHistory()
  const filtered = history.filter(est => est.timestamp !== timestamp)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
} 