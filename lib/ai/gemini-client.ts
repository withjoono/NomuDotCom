import { GoogleGenAI } from '@google/genai'

// Gemini 클라이언트 초기화
const apiKey = process.env.GEMINI_API_KEY

if (!apiKey) {
  console.warn('GEMINI_API_KEY is not set. AI features will not work.')
}

export const genAI = apiKey ? new GoogleGenAI({ apiKey }) : null

// 모델 설정
import { MODEL_NAME } from '@/lib/ai/model'
export { MODEL_NAME }

// 생성 설정
export const generationConfig = {
  temperature: 0.7,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 2048,
}

// 안전 설정
export const safetySettings = [
  {
    category: 'HARM_CATEGORY_HARASSMENT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_HATE_SPEECH',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
]

// 스트리밍 채팅 생성
export async function* streamChat(
  systemPrompt: string,
  userMessage: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[] = []
) {
  if (!genAI) {
    yield 'AI 서비스가 설정되지 않았습니다. GEMINI_API_KEY를 확인해주세요.'
    return
  }

  const model = genAI.models.generateContentStream({
    model: MODEL_NAME,
    config: generationConfig,
    contents: [
      {
        role: 'user',
        parts: [{ text: systemPrompt }],
      },
      ...history,
      {
        role: 'user',
        parts: [{ text: userMessage }],
      },
    ],
  })

  for await (const chunk of await model) {
    const text = chunk.text
    if (text) {
      yield text
    }
  }
}

// 일반 채팅 (스트리밍 없음)
export async function chat(
  systemPrompt: string,
  userMessage: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[] = []
): Promise<string> {
  if (!genAI) {
    return 'AI 서비스가 설정되지 않았습니다. GEMINI_API_KEY를 확인해주세요.'
  }

  const response = await genAI.models.generateContent({
    model: MODEL_NAME,
    config: generationConfig,
    contents: [
      {
        role: 'user',
        parts: [{ text: systemPrompt }],
      },
      ...history,
      {
        role: 'user',
        parts: [{ text: userMessage }],
      },
    ],
  })

  return response.text || ''
}

// 기능 추출을 위한 구조화된 출력
export async function extractFeatures(
  prompt: string,
  userInput: string
): Promise<{
  features: string[]
  reasoning: string
  confidence: number
}> {
  if (!genAI) {
    return { features: [], reasoning: 'AI 서비스 미설정', confidence: 0 }
  }

  const response = await genAI.models.generateContent({
    model: MODEL_NAME,
    config: {
      ...generationConfig,
      responseMimeType: 'application/json',
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: `${prompt}\n\n사용자 입력: ${userInput}` }],
      },
    ],
  })

  try {
    const text = response.text || '{}'
    return JSON.parse(text)
  } catch {
    return { features: [], reasoning: '파싱 실패', confidence: 0 }
  }
}
