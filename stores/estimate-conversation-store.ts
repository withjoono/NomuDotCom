import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// 대화 단계 정의
export type ConversationPhase =
  | 'greeting'        // 인사 & 프로젝트 질문
  | 'understanding'   // 상세 요구사항 파악
  | 'recommending'    // 기능 추천
  | 'design'          // 디자인 등급 선택
  | 'timeline'        // 일정/옵션 확인
  | 'finalizing'      // 최종 확인
  | 'contact'         // 고객 정보 수집
  | 'complete'        // 완료

// 메시지 타입
export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  // 특수 UI 요소
  ui?: {
    type: 'feature-suggestions' | 'design-selector' | 'estimate-summary' | 'contact-form'
    data?: Record<string, unknown>
  }
}

// 추출된 데이터
export interface ExtractedData {
  projectType?: string
  projectDescription?: string
  features: string[]
  designTier?: 'basic' | 'standard' | 'premium'
  urgency?: 'normal' | 'urgent' | 'flexible'
  additionalNotes?: string
  clientInfo?: {
    name?: string
    email?: string
    phone?: string
    company?: string
  }
}

// 견적 결과
export interface EstimateResult {
  basePrice: number
  featuresPrice: number
  designMultiplier: number
  urgencyMultiplier: number
  totalPrice: number
  totalPriceWithVat: number
  estimatedDays: number
  breakdown: {
    category: string
    items: {
      name: string
      price: number
      days: number
    }[]
  }[]
}

// 스토어 인터페이스
function createSessionId(): string {
  return `sess-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

interface EstimateConversationStore {
  // 상태
  sessionId: string
  phase: ConversationPhase
  messages: Message[]
  extractedData: ExtractedData
  currentEstimate: EstimateResult | null
  isLoading: boolean
  error: string | null

  // 액션
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void
  updatePhase: (phase: ConversationPhase) => void
  updateExtractedData: (data: Partial<ExtractedData>) => void
  setEstimate: (estimate: EstimateResult | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  reset: () => void

  // 편의 메서드
  addUserMessage: (content: string) => void
  addAssistantMessage: (content: string, ui?: Message['ui']) => void
}

// 초기 상태
const initialState = {
  sessionId: createSessionId(),
  phase: 'greeting' as ConversationPhase,
  messages: [] as Message[],
  extractedData: {
    features: [],
  } as ExtractedData,
  currentEstimate: null as EstimateResult | null,
  isLoading: false,
  error: null as string | null,
}

// 스토어 생성
export const useEstimateConversationStore = create<EstimateConversationStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      addMessage: (message) => {
        const newMessage: Message = {
          ...message,
          id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          timestamp: new Date(),
        }
        set((state) => ({
          messages: [...state.messages, newMessage],
        }))
      },

      updatePhase: (phase) => set({ phase }),

      updateExtractedData: (data) =>
        set((state) => ({
          extractedData: { ...state.extractedData, ...data },
        })),

      setEstimate: (estimate) => set({ currentEstimate: estimate }),

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      reset: () => set({ ...initialState, sessionId: createSessionId() }),

      addUserMessage: (content) => {
        get().addMessage({ role: 'user', content })
      },

      addAssistantMessage: (content, ui) => {
        get().addMessage({ role: 'assistant', content, ui })
      },
    }),
    {
      name: 'estimate-conversation',
      partialize: (state) => ({
        sessionId: state.sessionId,
        phase: state.phase,
        messages: state.messages,
        extractedData: state.extractedData,
        currentEstimate: state.currentEstimate,
      }),
    }
  )
)

// 단계별 진행률 계산
export function getPhaseProgress(phase: ConversationPhase): number {
  const phases: ConversationPhase[] = [
    'greeting',
    'understanding',
    'recommending',
    'design',
    'timeline',
    'finalizing',
    'contact',
    'complete',
  ]
  const index = phases.indexOf(phase)
  return Math.round((index / (phases.length - 1)) * 100)
}

// 단계별 설명
export function getPhaseDescription(phase: ConversationPhase): string {
  const descriptions: Record<ConversationPhase, string> = {
    greeting: '프로젝트 소개',
    understanding: '요구사항 파악',
    recommending: '기능 추천',
    design: '디자인 선택',
    timeline: '일정 확인',
    finalizing: '최종 검토',
    contact: '연락처 입력',
    complete: '견적 완료',
  }
  return descriptions[phase]
}
