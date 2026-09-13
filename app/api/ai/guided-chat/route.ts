import { GoogleGenAI } from '@google/genai'
import {
  buildSystemPrompt,
  PHASE_TRANSITION_PROMPT,
  FEATURE_PRICES,
  PROJECT_BASE_PRICES,
} from '@/lib/ai/prompts/guided-conversation'
import type { ConversationPhase, ExtractedData, EstimateResult } from '@/stores/estimate-conversation-store'
import { saveEstimateLead } from '@/lib/leads'

// Gemini 클라이언트
const apiKey = process.env.GEMINI_API_KEY
const genAI = apiKey ? new GoogleGenAI({ apiKey }) : null

// 모델 설정
import { MODEL_NAME } from '@/lib/ai/model'

interface RequestBody {
  message: string
  phase: ConversationPhase
  sessionId?: string
  history: { role: 'user' | 'assistant'; content: string }[]
  extractedData: ExtractedData
  currentEstimate: EstimateResult | null
}

// 견적 계산 함수
function calculateEstimate(data: ExtractedData): EstimateResult | null {
  if (!data.projectType) return null

  // 프로젝트 기본 가격
  const projectConfig = PROJECT_BASE_PRICES[data.projectType] || PROJECT_BASE_PRICES['custom']
  let basePrice = projectConfig.basePrice
  let baseDays = projectConfig.baseDays

  // 기능별 가격 계산
  let featuresPrice = 0
  let featuresDays = 0
  const breakdown: EstimateResult['breakdown'] = []

  const featureItems: { name: string; price: number; days: number }[] = []
  for (const featureId of data.features) {
    const feature = FEATURE_PRICES[featureId]
    if (feature) {
      featuresPrice += feature.price
      featuresDays += feature.days
      featureItems.push({
        name: feature.name,
        price: feature.price,
        days: feature.days,
      })
    }
  }

  if (featureItems.length > 0) {
    breakdown.push({
      category: '추가 기능',
      items: featureItems,
    })
  }

  // 디자인 배율
  const designMultipliers = {
    basic: 1.0,
    standard: 1.3,
    premium: 1.6,
  }
  const designMultiplier = designMultipliers[data.designTier || 'basic']

  // 긴급도 배율
  const urgencyMultipliers = {
    normal: 1.0,
    urgent: 1.3,
    flexible: 0.95,
  }
  const urgencyMultiplier = urgencyMultipliers[data.urgency || 'normal']

  // 총 계산
  const totalPrice = Math.round((basePrice + featuresPrice) * designMultiplier * urgencyMultiplier)
  const totalPriceWithVat = Math.round(totalPrice * 1.1)
  const estimatedDays = Math.round((baseDays + featuresDays) / (data.urgency === 'urgent' ? 1.2 : 1))

  return {
    basePrice,
    featuresPrice,
    designMultiplier,
    urgencyMultiplier,
    totalPrice,
    totalPriceWithVat,
    estimatedDays,
    breakdown: [
      {
        category: '기본 개발',
        items: [{ name: projectConfig.name, price: basePrice, days: baseDays }],
      },
      ...breakdown,
    ],
  }
}

// 단계 전환 판단
async function analyzePhaseTransition(
  message: string,
  phase: ConversationPhase,
  extractedData: ExtractedData
): Promise<{
  shouldTransition: boolean
  nextPhase: ConversationPhase | null
  newExtractedData: Partial<ExtractedData>
}> {
  if (!genAI) {
    return { shouldTransition: false, nextPhase: null, newExtractedData: {} }
  }

  const prompt = `
현재 단계: ${phase}
현재 파악된 정보: ${JSON.stringify(extractedData)}
사용자 메시지: ${message}

${PHASE_TRANSITION_PROMPT}
`

  try {
    const response = await genAI.models.generateContent({
      model: MODEL_NAME,
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        temperature: 0.3,
        maxOutputTokens: 1024,
        responseMimeType: 'application/json',
      },
    })

    const text = response.text || '{}'
    const result = JSON.parse(text)

    return {
      shouldTransition: result.shouldTransition || false,
      nextPhase: result.nextPhase || null,
      newExtractedData: result.extractedInfo || {},
    }
  } catch {
    // 기본적인 규칙 기반 전환
    const transitions: Partial<Record<ConversationPhase, ConversationPhase>> = {
      greeting: 'understanding',
      understanding: 'recommending',
      recommending: 'design',
      design: 'timeline',
      timeline: 'finalizing',
      finalizing: 'contact',
      contact: 'complete',
    }

    return {
      shouldTransition: false,
      nextPhase: transitions[phase] || null,
      newExtractedData: {},
    }
  }
}

export async function POST(request: Request) {
  try {
    // API 키 확인
    if (!genAI) {
      return new Response(
        JSON.stringify({ error: 'AI 서비스가 설정되지 않았습니다.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const body: RequestBody = await request.json()
    const { sessionId, message, phase, history, extractedData, currentEstimate } = body

    // 첫 메시지인 경우 (greeting 단계에서 히스토리 없음)
    const isFirstMessage = phase === 'greeting' && history.length === 0

    // 단계 전환 분석
    const transitionResult = isFirstMessage
      ? { shouldTransition: false, nextPhase: null, newExtractedData: {} }
      : await analyzePhaseTransition(message, phase, extractedData)

    // 새로운 추출 데이터 병합
    const updatedExtractedData = {
      ...extractedData,
      ...transitionResult.newExtractedData,
    }

    // 견적 재계산
    const updatedEstimate = calculateEstimate(updatedExtractedData) || currentEstimate

    // 현재 또는 다음 단계 결정
    const activePhase = transitionResult.shouldTransition && transitionResult.nextPhase
      ? transitionResult.nextPhase
      : phase

    // 상담 진행 상황 저장 (응답 스트리밍을 막지 않도록 대기하지 않습니다)
    if (sessionId) {
      void saveEstimateLead({
        sessionId,
        phase: activePhase,
        extractedData: updatedExtractedData,
        estimate: updatedEstimate,
        messageCount: history.length + 1,
        lastUserMessage: isFirstMessage ? '' : message,
      }).catch((error) => console.error('[guided-chat] 상담 저장 실패:', error))
    }

    // 시스템 프롬프트 생성
    const systemPrompt = buildSystemPrompt(activePhase, updatedExtractedData, updatedEstimate)

    // 히스토리 변환
    const formattedHistory = history.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }))

    // 스트리밍 응답 생성
    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        try {
          // 메타데이터 먼저 전송
          const metadata = {
            type: 'metadata',
            phase: activePhase,
            extractedData: updatedExtractedData,
            estimate: updatedEstimate,
            transitioned: transitionResult.shouldTransition,
          }
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(metadata)}\n\n`))

          // AI 응답 스트리밍
          const response = await genAI.models.generateContentStream({
            model: MODEL_NAME,
            contents: [
              {
                role: 'user',
                parts: [{ text: systemPrompt }],
              },
              ...formattedHistory,
              {
                role: 'user',
                parts: [{ text: isFirstMessage ? '안녕하세요, 견적 상담을 시작해주세요.' : message }],
              },
            ],
            config: {
              temperature: 0.7,
              topP: 0.95,
              topK: 40,
              maxOutputTokens: 2048,
            },
          })

          for await (const chunk of response) {
            const text = chunk.text
            if (text) {
              const data = JSON.stringify({ type: 'content', content: text })
              controller.enqueue(encoder.encode(`data: ${data}\n\n`))
            }
          }

          // 스트림 종료
          controller.enqueue(encoder.encode('data: [DONE]\n\n'))
          controller.close()
        } catch (error) {
          console.error('Streaming error:', error)
          const errorData = JSON.stringify({
            type: 'error',
            error: 'AI 응답 생성 중 오류가 발생했습니다.',
          })
          controller.enqueue(encoder.encode(`data: ${errorData}\n\n`))
          controller.close()
        }
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  } catch (error) {
    console.error('Guided chat API error:', error)
    return new Response(
      JSON.stringify({ error: '서버 오류가 발생했습니다.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}

// 초기 인사 메시지 생성 (GET 요청)
export async function GET() {
  try {
    if (!genAI) {
      return new Response(
        JSON.stringify({
          message: '안녕하세요! 노무닷컴 AI 견적 어시스턴트입니다 🤖\n\n어떤 인사/노무관리 시스템이 필요하신가요?\n간단히 설명해 주시면 맞춤 견적을 도와드릴게요!',
        }),
        { headers: { 'Content-Type': 'application/json' } }
      )
    }

    const systemPrompt = buildSystemPrompt('greeting', { features: [] }, null)

    const response = await genAI.models.generateContent({
      model: MODEL_NAME,
      contents: [
        {
          role: 'user',
          parts: [{ text: `${systemPrompt}\n\n사용자가 방금 페이지에 접속했습니다. 인사 메시지를 생성해주세요.` }],
        },
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 512,
      },
    })

    return new Response(
      JSON.stringify({ message: response.text }),
      { headers: { 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    console.error('Initial message error:', error)
    return new Response(
      JSON.stringify({
        message: '안녕하세요! 노무닷컴 AI 견적 어시스턴트입니다 🤖\n\n어떤 인사/노무관리 시스템이 필요하신가요?\n간단히 설명해 주시면 맞춤 견적을 도와드릴게요!',
      }),
      { headers: { 'Content-Type': 'application/json' } }
    )
  }
}
