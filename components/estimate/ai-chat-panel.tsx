"use client"

import { useState, useRef, useEffect, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MessageSquare,
  Send,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Loader2,
  Bot,
  User
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { useAIChat, type WizardContext, type ChatMessage } from '@/hooks/use-ai-chat'
import { cn } from '@/lib/utils'

interface AIChatPanelProps {
  context: WizardContext
  onFeatureSuggestion?: (features: string[]) => void
  className?: string
}

export default function AIChatPanel({
  context,
  onFeatureSuggestion,
  className
}: AIChatPanelProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const { messages, isLoading, error, sendMessage, analyzeInput } = useAIChat(context)

  // 새 메시지가 오면 스크롤
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // 패널 열릴 때 입력창 포커스
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [isOpen])

  // 메시지 전송
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isLoading) return

    const message = inputValue.trim()
    setInputValue('')

    // 메시지 전송
    await sendMessage(message)

    // 기능 분석 (백그라운드)
    if (onFeatureSuggestion) {
      const analysis = await analyzeInput(message)
      if (analysis && analysis.features.length > 0) {
        onFeatureSuggestion(analysis.features)
      }
    }
  }

  // 빠른 질문 버튼
  const quickQuestions = [
    '어떤 기능이 필요할까요?',
    '예산은 얼마나 잡아야 할까요?',
    '개발 기간은 얼마나 걸릴까요?',
  ]

  return (
    <>
      {/* 토글 버튼 (패널 닫혔을 때) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed right-4 bottom-4 z-50"
          >
            <Button
              onClick={() => setIsOpen(true)}
              className="h-14 w-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-lg"
            >
              <MessageSquare className="h-6 w-6" />
            </Button>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 채팅 패널 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={cn(
              "fixed right-0 top-0 h-full w-full sm:w-[400px] z-50",
              "bg-gradient-to-b from-gray-900 to-black border-l border-white/10",
              "flex flex-col shadow-2xl",
              className
            )}
          >
            {/* 헤더 */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">AI 견적 어시스턴트</h3>
                  <p className="text-xs text-gray-400">무엇이든 물어보세요</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white sm:hidden"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* 메시지 영역 */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}

                {/* 로딩 표시 */}
                {isLoading && messages[messages.length - 1]?.content === '' && (
                  <div className="flex items-center gap-2 text-gray-400">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm">생각 중...</span>
                  </div>
                )}

                {/* 오류 표시 */}
                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-sm text-red-400">
                    {error}
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* 빠른 질문 */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-gray-500 mb-2">빠른 질문</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setInputValue(question)
                        inputRef.current?.focus()
                      }}
                      className="text-xs border-white/10 hover:bg-white/5"
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* 입력 영역 */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 bg-white/5">
              <div className="flex gap-2">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="메시지를 입력하세요..."
                  disabled={isLoading}
                  className="flex-1 bg-white/10 border-white/10 focus:border-blue-500 text-white placeholder:text-gray-500"
                />
                <Button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="bg-blue-500 hover:bg-blue-600"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Powered by Google Gemini
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 오버레이 (모바일) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 sm:hidden"
          />
        )}
      </AnimatePresence>
    </>
  )
}

// 메시지 버블 컴포넌트
function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex gap-3",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* 아바타 */}
      <div className={cn(
        "h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0",
        isUser
          ? "bg-blue-500"
          : "bg-gradient-to-r from-purple-500 to-pink-500"
      )}>
        {isUser ? (
          <User className="h-4 w-4 text-white" />
        ) : (
          <Bot className="h-4 w-4 text-white" />
        )}
      </div>

      {/* 메시지 내용 */}
      <div className={cn(
        "max-w-[80%] rounded-2xl px-4 py-2",
        isUser
          ? "bg-blue-500 text-white rounded-br-md"
          : "bg-white/10 text-white rounded-bl-md"
      )}>
        <p className="text-sm whitespace-pre-wrap break-words">
          {message.content}
          {message.isStreaming && (
            <span className="inline-block w-2 h-4 ml-1 bg-white/50 animate-pulse" />
          )}
        </p>

        {/* 추천 기능 배지 */}
        {message.suggestedFeatures && message.suggestedFeatures.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {message.suggestedFeatures.map((feature, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-xs bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                + {feature}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
