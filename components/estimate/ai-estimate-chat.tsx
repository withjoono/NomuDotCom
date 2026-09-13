'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Loader2, RotateCcw, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  useEstimateConversationStore,
  getPhaseProgress,
  getPhaseDescription,
  type Message,
  type ConversationPhase,
  type ExtractedData,
  type EstimateResult,
} from '@/stores/estimate-conversation-store'
import { cn } from '@/lib/utils'

// 메시지 컴포넌트
function ChatMessage({ message, isLatest }: { message: Message; isLatest: boolean }) {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'flex gap-3 max-w-[85%]',
        isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'
      )}
    >
      {/* 아바타 */}
      <div
        className={cn(
          'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white'
        )}
      >
        {isUser ? (
          <span className="text-sm font-medium">U</span>
        ) : (
          <Sparkles className="w-4 h-4" />
        )}
      </div>

      {/* 메시지 내용 */}
      <div
        className={cn(
          'rounded-2xl px-4 py-3',
          isUser
            ? 'bg-primary text-primary-foreground rounded-tr-sm'
            : 'bg-muted rounded-tl-sm'
        )}
      >
        <div className="text-sm whitespace-pre-wrap leading-relaxed">
          {message.content}
        </div>
        {isLatest && !isUser && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="inline-block w-1.5 h-4 bg-current ml-0.5 -mb-0.5"
          />
        )}
      </div>
    </motion.div>
  )
}

// 진행 상태 표시 컴포넌트
function ProgressIndicator({ phase }: { phase: ConversationPhase }) {
  const progress = getPhaseProgress(phase)
  const description = getPhaseDescription(phase)

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-muted/50 rounded-lg">
      <div className="flex-1">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-muted-foreground">{description}</span>
          <span className="font-medium">{progress}%</span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  )
}

// 스트리밍 타입
interface StreamMetadata {
  type: 'metadata'
  phase: ConversationPhase
  extractedData: ExtractedData
  estimate: EstimateResult | null
  transitioned: boolean
}

interface StreamContent {
  type: 'content'
  content: string
}

interface StreamError {
  type: 'error'
  error: string
}

type StreamData = StreamMetadata | StreamContent | StreamError

// 메인 채팅 컴포넌트
export function AIEstimateChat() {
  const [input, setInput] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const [streamingContent, setStreamingContent] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const {
    sessionId,
    phase,
    messages,
    extractedData,
    currentEstimate,
    isLoading,
    addUserMessage,
    addAssistantMessage,
    updatePhase,
    updateExtractedData,
    setEstimate,
    setLoading,
    reset,
  } = useEstimateConversationStore()

  // 스크롤 함수
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  // 메시지 변경 시 스크롤
  useEffect(() => {
    scrollToBottom()
  }, [messages, streamingContent, scrollToBottom])

  // 초기 인사 메시지 로드
  useEffect(() => {
    if (messages.length === 0 && phase === 'greeting') {
      loadInitialMessage()
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // 초기 메시지 로드 함수
  const loadInitialMessage = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/ai/guided-chat')
      const data = await response.json()
      addAssistantMessage(data.message)
    } catch (error) {
      console.error('Failed to load initial message:', error)
      addAssistantMessage(
        '안녕하세요! 노무닷컴 AI 견적 어시스턴트입니다 🤖\n\n어떤 인사/노무관리 시스템이 필요하신가요?\n간단히 설명해 주시면 맞춤 견적을 도와드릴게요!'
      )
    } finally {
      setLoading(false)
    }
  }

  // 메시지 전송
  const handleSend = async () => {
    const trimmedInput = input.trim()
    if (!trimmedInput || isStreaming) return

    // 사용자 메시지 추가
    addUserMessage(trimmedInput)
    setInput('')
    setIsStreaming(true)
    setStreamingContent('')

    try {
      const response = await fetch('/api/ai/guided-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          message: trimmedInput,
          phase,
          history: messages.map((m) => ({ role: m.role, content: m.content })),
          extractedData,
          currentEstimate,
        }),
      })

      if (!response.ok) throw new Error('API error')

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let fullContent = ''

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6)
              if (data === '[DONE]') continue

              try {
                const parsed: StreamData = JSON.parse(data)

                if (parsed.type === 'metadata') {
                  // 메타데이터 업데이트
                  if (parsed.phase !== phase) {
                    updatePhase(parsed.phase)
                  }
                  if (parsed.extractedData) {
                    updateExtractedData(parsed.extractedData)
                  }
                  if (parsed.estimate) {
                    setEstimate(parsed.estimate)
                  }
                } else if (parsed.type === 'content') {
                  fullContent += parsed.content
                  setStreamingContent(fullContent)
                } else if (parsed.type === 'error') {
                  console.error('Stream error:', parsed.error)
                }
              } catch {
                // JSON 파싱 실패 무시
              }
            }
          }
        }
      }

      // 스트리밍 완료 후 메시지 추가
      if (fullContent) {
        addAssistantMessage(fullContent)
      }
    } catch (error) {
      console.error('Send message error:', error)
      addAssistantMessage('죄송합니다. 오류가 발생했습니다. 다시 시도해 주세요.')
    } finally {
      setIsStreaming(false)
      setStreamingContent('')
    }
  }

  // 키보드 이벤트
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  // 리셋
  const handleReset = () => {
    if (confirm('대화를 초기화하시겠습니까?')) {
      reset()
      setTimeout(loadInitialMessage, 100)
    }
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* 헤더 */}
      <div className="flex-shrink-0 border-b p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold">AI 견적 어시스턴트</h2>
              <p className="text-xs text-muted-foreground">노무닷컴</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleReset}
            className="text-muted-foreground"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
        <ProgressIndicator phase={phase} />
      </div>

      {/* 메시지 영역 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence mode="popLayout">
          {messages.map((message, index) => (
            <ChatMessage
              key={message.id}
              message={message}
              isLatest={false}
            />
          ))}
        </AnimatePresence>

        {/* 스트리밍 중인 메시지 */}
        {isStreaming && streamingContent && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3 max-w-[85%] mr-auto"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="text-sm whitespace-pre-wrap leading-relaxed">
                {streamingContent}
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block w-1.5 h-4 bg-foreground ml-0.5 -mb-0.5"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* 로딩 인디케이터 */}
        {(isLoading || (isStreaming && !streamingContent)) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3 max-w-[85%] mr-auto"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>답변을 생성하고 있어요...</span>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 입력 영역 */}
      <div className="flex-shrink-0 border-t p-4">
        <div className="flex gap-2">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="메시지를 입력하세요..."
            className="min-h-[44px] max-h-[120px] resize-none"
            disabled={isStreaming || isLoading}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isStreaming || isLoading}
            size="icon"
            className="h-11 w-11 flex-shrink-0"
          >
            {isStreaming ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Shift + Enter로 줄바꿈, Enter로 전송
        </p>
      </div>
    </div>
  )
}
