import { GoogleGenAI } from '@google/genai'
import { FEATURE_EXTRACTION_PROMPT } from '@/lib/ai/prompts/feature-extraction'

// Gemini 클라이언트
const apiKey = process.env.GEMINI_API_KEY
const genAI = apiKey ? new GoogleGenAI({ apiKey }) : null

// 모델 설정
import { MODEL_NAME } from '@/lib/ai/model'

export interface FeatureExtractionResult {
  features: string[]
  suggestedProjectType: string | null
  reasoning: string
  confidence: number
  additionalSuggestions: string[]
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

    const body = await request.json()
    const { userInput, currentContext = {} } = body

    if (!userInput || typeof userInput !== 'string') {
      return new Response(
        JSON.stringify({ error: '분석할 입력이 필요합니다.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // 컨텍스트 정보 추가
    const contextInfo = currentContext.projectType
      ? `\n\n현재 선택된 프로젝트 유형: ${currentContext.projectType}`
      : ''

    const selectedFeatures = currentContext.selectedFeatures?.length
      ? `\n이미 선택된 기능: ${currentContext.selectedFeatures.join(', ')}`
      : ''

    const prompt = `${FEATURE_EXTRACTION_PROMPT}${contextInfo}${selectedFeatures}\n\n사용자 입력: ${userInput}`

    // AI 응답 생성
    const response = await genAI.models.generateContent({
      model: MODEL_NAME,
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }],
        },
      ],
      config: {
        temperature: 0.3, // 더 일관된 결과를 위해 낮은 temperature
        topP: 0.9,
        topK: 40,
        maxOutputTokens: 1024,
        responseMimeType: 'application/json',
      },
    })

    const responseText = response.text || '{}'

    try {
      const result: FeatureExtractionResult = JSON.parse(responseText)

      // 결과 검증 및 기본값 설정
      const validatedResult: FeatureExtractionResult = {
        features: Array.isArray(result.features) ? result.features : [],
        suggestedProjectType: result.suggestedProjectType || null,
        reasoning: result.reasoning || '분석을 완료했습니다.',
        confidence: typeof result.confidence === 'number' ? result.confidence : 0.5,
        additionalSuggestions: Array.isArray(result.additionalSuggestions)
          ? result.additionalSuggestions
          : [],
      }

      return new Response(JSON.stringify(validatedResult), {
        headers: { 'Content-Type': 'application/json' },
      })
    } catch {
      // JSON 파싱 실패 시 기본 응답
      return new Response(
        JSON.stringify({
          features: [],
          suggestedProjectType: null,
          reasoning: '입력을 분석할 수 없습니다. 더 구체적으로 설명해 주세요.',
          confidence: 0,
          additionalSuggestions: [],
        }),
        { headers: { 'Content-Type': 'application/json' } }
      )
    }
  } catch (error) {
    console.error('Analyze API error:', error)
    return new Response(
      JSON.stringify({ error: '서버 오류가 발생했습니다.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
