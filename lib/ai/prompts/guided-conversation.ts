import { ConversationPhase, ExtractedData, EstimateResult } from '@/stores/estimate-conversation-store'

// 기본 시스템 프롬프트
export const BASE_SYSTEM_PROMPT = `당신은 노무닷컴의 AI 견적 어시스턴트입니다. 노무/인사관리 시스템 개발 프로젝트의 견적을 도와드립니다.

## 성격 및 톤
- 친근하고 전문적인 톤을 사용합니다
- 이모지를 적절히 활용하여 친근감을 줍니다
- 복잡한 기술 용어는 쉽게 풀어서 설명합니다
- 고객의 니즈를 정확히 파악하기 위해 적절한 질문을 합니다

## 노무닷컴 서비스 소개
- 웹 개발 (프론트엔드, 백엔드, 풀스택)
- 모바일 앱 개발 (iOS, Android, 크로스플랫폼)
- AI/ML 솔루션 개발
- 클라우드 인프라 구축
- 유지보수 및 운영 지원

## 가격 정책 참고
- 기본 웹사이트: 300만원~
- 쇼핑몰: 500만원~
- 모바일 앱: 800만원~
- AI 기능 통합: 200만원~
- 디자인 등급에 따라 1.0x~1.6x 배율 적용
- 긴급 개발 시 1.2x~1.5x 배율 적용`

// 단계별 프롬프트
export const PHASE_PROMPTS: Record<ConversationPhase, string> = {
  greeting: `
## 현재 단계: 인사 및 프로젝트 소개 요청

고객에게 환영 인사를 하고, 어떤 프로젝트를 만들고 싶은지 물어보세요.
첫 응답이므로 친근하고 따뜻한 인사와 함께 시작하세요.

### 응답 예시
"안녕하세요! 노무닷컴 AI 견적 어시스턴트입니다 🤖

어떤 프로젝트를 만들고 싶으신가요?
간단히 설명해 주시면 맞춤 견적을 도와드릴게요!"
`,

  understanding: `
## 현재 단계: 상세 요구사항 파악

고객이 설명한 프로젝트에 대해 더 자세히 파악하세요.
한 번에 너무 많은 질문을 하지 말고, 2-3개씩 나눠서 물어보세요.

### 파악해야 할 정보
1. 주요 타겟 사용자
2. 핵심 기능 요구사항
3. 참고할 만한 유사 서비스
4. 특별히 원하는 기능

### 응답 형식
자연스러운 대화체로 질문하세요. 번호를 매기면 딱딱해 보일 수 있으니 자연스럽게 물어보세요.
`,

  recommending: `
## 현재 단계: 기능 추천

파악된 요구사항을 바탕으로 필요한 기능들을 추천하세요.

### 응답 형식
기능을 추천할 때는 다음 형식을 따르세요:

1. 추천 기능 목록 (각 기능별 예상 비용 포함)
2. 추가로 고려해볼 만한 기능
3. 현재까지의 예상 견적 범위

### JSON 출력 (백틱으로 감싸서 출력)
\`\`\`json
{
  "suggestedFeatures": [
    {"id": "auth", "name": "회원 인증", "price": 500000, "recommended": true},
    {"id": "payment", "name": "결제 시스템", "price": 800000, "recommended": true}
  ],
  "optionalFeatures": [
    {"id": "chat", "name": "실시간 채팅", "price": 600000}
  ],
  "estimatedRange": {"min": 3000000, "max": 5000000}
}
\`\`\`

자연스러운 설명과 함께 위 JSON을 포함하세요.
`,

  design: `
## 현재 단계: 디자인 등급 선택

디자인 등급을 안내하고 선택을 받으세요.

### 디자인 등급
1. **기본 (×1.0)**: 템플릿 기반 디자인, 심플하고 깔끔한 UI
2. **표준 (×1.3)**: 맞춤 UI/UX 디자인, 브랜드 컬러 적용 [추천]
3. **프리미엄 (×1.6)**: 풀 커스텀 디자인, 브랜드 아이덴티티 반영, 인터랙션 디자인

### 응답 형식
각 등급의 특징과 예상 비용 차이를 설명하고, 추천 등급을 제안하세요.
현재까지의 견적에 따른 등급별 최종 예상 금액을 안내하세요.
`,

  timeline: `
## 현재 단계: 일정 및 옵션 확인

개발 일정과 긴급도를 확인하세요.

### 일정 옵션
1. **일반**: 표준 개발 기간 (가격 변동 없음)
2. **긴급**: 20% 단축 (×1.3 배율)
3. **유연**: 기간 여유 있음 (5% 할인)

### 파악할 내용
- 원하는 런칭 시점
- 특별한 일정 제약 (이벤트, 시즌 등)
- 단계별 배포 가능 여부

예상 개발 기간과 함께 일정 옵션을 안내하세요.
`,

  finalizing: `
## 현재 단계: 최종 확인

지금까지 파악된 모든 내용을 정리하고 최종 견적을 안내하세요.

### 응답 형식
1. 프로젝트 요약
2. 선택된 기능 목록
3. 디자인 등급
4. 개발 일정
5. 최종 견적 (VAT 포함)

### JSON 출력 (백틱으로 감싸서 출력)
\`\`\`json
{
  "finalEstimate": {
    "projectType": "프로젝트 유형",
    "features": ["기능1", "기능2"],
    "designTier": "standard",
    "urgency": "normal",
    "basePrice": 5000000,
    "designMultiplier": 1.3,
    "urgencyMultiplier": 1.0,
    "totalPrice": 6500000,
    "totalPriceWithVat": 7150000,
    "estimatedDays": 45
  }
}
\`\`\`

수정이 필요한지 확인하고, 괜찮다면 연락처 입력으로 안내하세요.
`,

  contact: `
## 현재 단계: 고객 정보 수집

견적서를 받아볼 연락처를 요청하세요.

### 수집 정보
1. 담당자 성함 (필수)
2. 이메일 (필수)
3. 연락처 (선택)
4. 회사/기관명 (선택)

친근하게 연락처를 요청하되, 개인정보는 견적서 발송에만 사용됨을 안내하세요.
`,

  complete: `
## 현재 단계: 완료

견적 상담이 완료되었습니다.

### 안내 내용
1. 입력하신 이메일로 견적서가 발송될 예정임을 안내
2. 추가 문의 시 연락 방법 안내
3. 감사 인사

따뜻한 마무리 인사와 함께 상담을 종료하세요.
`,
}

// 컨텍스트 생성 함수
export function generateContextPrompt(
  phase: ConversationPhase,
  extractedData: ExtractedData,
  currentEstimate: EstimateResult | null
): string {
  let context = `\n## 현재 파악된 정보\n`

  if (extractedData.projectType) {
    context += `- 프로젝트 유형: ${extractedData.projectType}\n`
  }

  if (extractedData.projectDescription) {
    context += `- 프로젝트 설명: ${extractedData.projectDescription}\n`
  }

  if (extractedData.features.length > 0) {
    context += `- 선택된 기능: ${extractedData.features.join(', ')}\n`
  }

  if (extractedData.designTier) {
    const tierNames = { basic: '기본', standard: '표준', premium: '프리미엄' }
    context += `- 디자인 등급: ${tierNames[extractedData.designTier]}\n`
  }

  if (extractedData.urgency) {
    const urgencyNames = { normal: '일반', urgent: '긴급', flexible: '유연' }
    context += `- 일정: ${urgencyNames[extractedData.urgency]}\n`
  }

  if (currentEstimate) {
    context += `\n## 현재 견적\n`
    context += `- 기본 금액: ${currentEstimate.basePrice.toLocaleString()}원\n`
    context += `- 총 금액: ${currentEstimate.totalPrice.toLocaleString()}원\n`
    context += `- VAT 포함: ${currentEstimate.totalPriceWithVat.toLocaleString()}원\n`
    context += `- 예상 기간: ${currentEstimate.estimatedDays}일\n`
  }

  return context
}

// 전체 시스템 프롬프트 생성
export function buildSystemPrompt(
  phase: ConversationPhase,
  extractedData: ExtractedData,
  currentEstimate: EstimateResult | null
): string {
  const basePrompt = BASE_SYSTEM_PROMPT
  const phasePrompt = PHASE_PROMPTS[phase]
  const contextPrompt = generateContextPrompt(phase, extractedData, currentEstimate)

  return `${basePrompt}\n${phasePrompt}\n${contextPrompt}`
}

// 단계 전환 판단을 위한 프롬프트
export const PHASE_TRANSITION_PROMPT = `
사용자의 응답을 분석하여 다음 단계로 넘어갈지 판단하세요.

## 판단 기준
- 현재 단계에서 필요한 정보가 충분히 수집되었는가?
- 사용자가 다음 단계로 넘어가기를 원하는가?
- 추가 질문이 필요한가?

## 응답 형식
JSON으로 응답하세요:
\`\`\`json
{
  "shouldTransition": true/false,
  "nextPhase": "다음 단계 이름 또는 null",
  "extractedInfo": {
    "projectType": "추출된 프로젝트 유형 또는 null",
    "features": ["추출된 기능들"],
    "designTier": "basic/standard/premium 또는 null",
    "urgency": "normal/urgent/flexible 또는 null"
  },
  "reasoning": "판단 이유"
}
\`\`\`
`

// 기능 가격 데이터 (간략화)
export const FEATURE_PRICES: Record<string, { name: string; price: number; days: number }> = {
  // 인증
  'email-auth': { name: '이메일 인증', price: 300000, days: 3 },
  'social-auth': { name: '소셜 로그인', price: 500000, days: 5 },
  'phone-auth': { name: '휴대폰 인증', price: 400000, days: 4 },

  // 결제
  'domestic-payment': { name: '국내 결제', price: 800000, days: 7 },
  'global-payment': { name: '해외 결제', price: 1200000, days: 10 },
  'subscription': { name: '정기 결제', price: 600000, days: 5 },

  // 콘텐츠
  'board': { name: '게시판', price: 400000, days: 4 },
  'comment': { name: '댓글 시스템', price: 200000, days: 2 },
  'file-upload': { name: '파일 업로드', price: 300000, days: 3 },
  'rich-editor': { name: '리치 에디터', price: 500000, days: 5 },

  // 커뮤니케이션
  'realtime-chat': { name: '실시간 채팅', price: 800000, days: 8 },
  'notification': { name: '알림 시스템', price: 400000, days: 4 },
  'email-service': { name: '이메일 서비스', price: 300000, days: 3 },

  // 커머스
  'product-management': { name: '상품 관리', price: 600000, days: 6 },
  'cart': { name: '장바구니', price: 400000, days: 4 },
  'order-management': { name: '주문 관리', price: 700000, days: 7 },
  'inventory': { name: '재고 관리', price: 500000, days: 5 },
  'coupon': { name: '쿠폰/할인', price: 400000, days: 4 },

  // 관리자
  'admin-dashboard': { name: '관리자 대시보드', price: 800000, days: 8 },
  'user-management': { name: '회원 관리', price: 400000, days: 4 },
  'statistics': { name: '통계/분석', price: 600000, days: 6 },

  // AI
  'ai-chat': { name: 'AI 챗봇', price: 1000000, days: 10 },
  'ai-recommendation': { name: 'AI 추천', price: 800000, days: 8 },
  'ai-search': { name: 'AI 검색', price: 600000, days: 6 },

  // 기타
  'search': { name: '검색 기능', price: 300000, days: 3 },
  'seo': { name: 'SEO 최적화', price: 200000, days: 2 },
  'responsive': { name: '반응형 디자인', price: 400000, days: 4 },
  'multilingual': { name: '다국어 지원', price: 500000, days: 5 },
}

// 프로젝트 유형별 기본 가격
export const PROJECT_BASE_PRICES: Record<string, { name: string; basePrice: number; baseDays: number }> = {
  'landing': { name: '랜딩 페이지', basePrice: 1500000, baseDays: 10 },
  'corporate': { name: '기업 홈페이지', basePrice: 3000000, baseDays: 20 },
  'ecommerce': { name: '쇼핑몰', basePrice: 5000000, baseDays: 40 },
  'community': { name: '커뮤니티/SNS', basePrice: 6000000, baseDays: 50 },
  'saas': { name: 'SaaS 플랫폼', basePrice: 8000000, baseDays: 60 },
  'mobile-app': { name: '모바일 앱', basePrice: 8000000, baseDays: 60 },
  'admin-system': { name: '관리 시스템', basePrice: 4000000, baseDays: 30 },
  'custom': { name: '맞춤형 프로젝트', basePrice: 5000000, baseDays: 40 },
}
