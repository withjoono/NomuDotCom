"use client"

import { useState, useCallback, useRef } from 'react'
import { WELCOME_MESSAGE } from '@/lib/ai/prompts/chat-system'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  isStreaming?: boolean
  suggestedFeatures?: string[]
}

export interface WizardContext {
  projectType?: string
  selectedFeatures?: string[]
  designTier?: string
  budget?: number
  timeline?: string
}

export interface UseAIChatReturn {
  messages: ChatMessage[]
  isLoading: boolean
  error: string | null
  sendMessage: (message: string) => Promise<void>
  clearMessages: () => void
  analyzeInput: (input: string) => Promise<FeatureAnalysisResult | null>
}

export interface FeatureAnalysisResult {
  features: string[]
  suggestedProjectType: string | null
  reasoning: string
  confidence: number
  additionalSuggestions: string[]
}

// 고유 ID 생성
function generateId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export function useAIChat(context: WizardContext = {}): UseAIChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: generateId(),
      role: 'assistant',
      content: WELCOME_MESSAGE,
      timestamp: new Date(),
    },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  // 메시지 전송 (스트리밍)
  const sendMessage = useCallback(
    async (message: string) => {
      if (!message.trim() || isLoading) return

      // 이전 요청 취소
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
      abortControllerRef.current = new AbortController()

      setError(null)
      setIsLoading(true)

      // 사용자 메시지 추가
      const userMessage: ChatMessage = {
        id: generateId(),
        role: 'user',
        content: message.trim(),
        timestamp: new Date(),
      }

      // 어시스턴트 메시지 플레이스홀더
      const assistantMessageId = generateId()
      const assistantMessage: ChatMessage = {
        id: assistantMessageId,
        role: 'assistant',
        content: '',
        timestamp: new Date(),
        isStreaming: true,
      }

      setMessages(prev => [...prev, userMessage, assistantMessage])

      try {
        // 히스토리 준비 (최근 10개 메시지만)
        const history = messages.slice(-10).map(msg => ({
          role: msg.role,
          content: msg.content,
        }))

        const response = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: message.trim(),
            history,
            context,
          }),
          signal: abortControllerRef.current.signal,
        })

        if (!response.ok) {
          throw new Error('AI 응답을 받을 수 없습니다.')
        }

        const reader = response.body?.getReader()
        const decoder = new TextDecoder()

        if (!reader) {
          throw new Error('스트림을 읽을 수 없습니다.')
        }

        let fullContent = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6)
              if (data === '[DONE]') break

              try {
                const parsed = JSON.parse(data)
                if (parsed.content) {
                  fullContent += parsed.content
                  // 스트리밍 업데이트
                  setMessages(prev =>
                    prev.map(msg =>
                      msg.id === assistantMessageId
                        ? { ...msg, content: fullContent }
                        : msg
                    )
                  )
                }
                if (parsed.error) {
                  throw new Error(parsed.error)
                }
              } catch {
                // JSON 파싱 오류 무시
              }
            }
          }
        }

        // 스트리밍 완료
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantMessageId
              ? { ...msg, isStreaming: false }
              : msg
          )
        )
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          // 요청 취소됨
          return
        }

        const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.'
        setError(errorMessage)

        // 오류 메시지로 업데이트
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantMessageId
              ? {
                  ...msg,
                  content: `죄송합니다. 오류가 발생했습니다: ${errorMessage}`,
                  isStreaming: false,
                }
              : msg
          )
        )
      } finally {
        setIsLoading(false)
      }
    },
    [messages, isLoading, context]
  )

  // 메시지 초기화
  const clearMessages = useCallback(() => {
    setMessages([
      {
        id: generateId(),
        role: 'assistant',
        content: WELCOME_MESSAGE,
        timestamp: new Date(),
      },
    ])
    setError(null)
  }, [])

  // 기능 분석 (비스트리밍)
  const analyzeInput = useCallback(
    async (input: string): Promise<FeatureAnalysisResult | null> => {
      if (!input.trim()) return null

      try {
        const response = await fetch('/api/ai/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userInput: input.trim(),
            currentContext: context,
          }),
        })

        if (!response.ok) {
          throw new Error('분석 요청에 실패했습니다.')
        }

        const result: FeatureAnalysisResult = await response.json()
        return result
      } catch (err) {
        console.error('Feature analysis error:', err)
        return null
      }
    },
    [context]
  )

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
    analyzeInput,
  }
}
