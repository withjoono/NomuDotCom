import { GoogleGenAI } from '@google/genai'
import { CHAT_SYSTEM_PROMPT, generateWizardContext } from '@/lib/ai/prompts/chat-system'

// Gemini 클라이언트
const apiKey = process.env.GEMINI_API_KEY
const genAI = apiKey ? new GoogleGenAI({ apiKey }) : null

// 모델 설정
import { MODEL_NAME } from '@/lib/ai/model'

export async function POST(request: Request) {
  try {
    // API 키 확인
    if (!genAI) {
      return new Response(
        JSON.stringify({ error: 'AI 서비스가 설정되지 않았습니다.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const body = await request.json()
    const { message, history = [], context = {} } = body

    if (!message || typeof message !== 'string') {
      return new Response(
        JSON.stringify({ error: '메시지가 필요합니다.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // 위저드 컨텍스트 생성
    const wizardContext = generateWizardContext(context)
    const systemPrompt = `${CHAT_SYSTEM_PROMPT}\n\n## 현재 고객 상태\n${wizardContext}`

    // 히스토리 변환
    const formattedHistory = history.map((msg: { role: string; content: string }) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }))

    // 스트리밍 응답 생성
    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        try {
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
                parts: [{ text: message }],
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
              // SSE 형식으로 전송
              const data = JSON.stringify({ content: text })
              controller.enqueue(encoder.encode(`data: ${data}\n\n`))
            }
          }

          // 스트림 종료
          controller.enqueue(encoder.encode('data: [DONE]\n\n'))
          controller.close()
        } catch (error) {
          console.error('Streaming error:', error)
          const errorData = JSON.stringify({ error: 'AI 응답 생성 중 오류가 발생했습니다.' })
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
    console.error('Chat API error:', error)
    return new Response(
      JSON.stringify({ error: '서버 오류가 발생했습니다.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
