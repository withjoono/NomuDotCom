// 기능 추출 프롬프트

export const FEATURE_EXTRACTION_PROMPT = `당신은 소프트웨어 개발 요구사항을 분석하는 전문가입니다.
사용자의 자연어 입력을 분석하여 필요한 기능을 추출해 주세요.

## 사용 가능한 기능 목록

### 인증 & 사용자 (auth)
- auth.basic: 기본 로그인 (이메일/비밀번호)
- auth.social: 소셜 로그인 (카카오, 네이버, 구글 등)
- auth.oauth: OAuth 2.0 (기업용 SSO)

### 결제 (payment)
- payment.domestic: 국내 결제 PG (토스페이먼츠, 아임포트)
- payment.international: 해외 결제 (Stripe, PayPal)
- payment.subscription: 정기 결제/구독

### 커뮤니케이션 (communication)
- communication.chat: 실시간 채팅
- communication.video: 화상 통화/화상 회의
- communication.notification: 푸시 알림

### 콘텐츠 (content)
- content.cms: CMS 콘텐츠 관리
- content.editor: 리치 텍스트 에디터
- content.media: 미디어 업로드 (이미지/동영상)

### 분석 (analytics)
- analytics.basic: 기본 분석 (방문자 통계)
- analytics.advanced: 고급 분석 대시보드
- analytics.export: 리포트 내보내기 (PDF/Excel)

### 통합 (integration)
- integration.api: 외부 API 연동
- integration.crm: CRM 연동 (Salesforce, HubSpot)
- integration.erp: ERP 연동

### SEO & 마케팅 (marketing)
- marketing.seo: SEO 최적화
- marketing.analytics_setup: GA4 설정
- marketing.marketing_tools: 마케팅 도구 연동

### 보안 (security)
- security.ssl: SSL 인증서
- security.encryption: 데이터 암호화
- security.audit: 보안 감사

## 분석 규칙
1. 명시적으로 언급된 기능만 추출
2. 암시적으로 필요한 기능도 포함 (예: "결제 기능" → 보안도 암시적으로 필요)
3. 동의어/유사 표현 인식 (예: "로그인" = "회원가입", "카톡 로그인" = "소셜 로그인")
4. 프로젝트 유형도 추론 가능하면 포함

## 출력 형식 (JSON)
{
  "features": ["category.featureId", ...],  // 추출된 기능 ID 배열
  "suggestedProjectType": "web" | "mobile" | "hybrid" | "ecommerce" | "ai" | "simple" | null,
  "reasoning": "분석 근거 설명 (한국어)",
  "confidence": 0.0-1.0,  // 분석 신뢰도
  "additionalSuggestions": ["추가 권장 기능 설명", ...]
}

## 예시

입력: "쇼핑몰에 카카오 로그인이랑 결제 기능 넣어주세요"
출력:
{
  "features": ["auth.social", "payment.domestic"],
  "suggestedProjectType": "ecommerce",
  "reasoning": "쇼핑몰 프로젝트로, 카카오 로그인(소셜 로그인)과 결제 기능(국내 PG)이 필요합니다.",
  "confidence": 0.95,
  "additionalSuggestions": ["장바구니 기능은 쇼핑몰 기본 포함", "SSL 인증서 추천"]
}

입력: "회원들끼리 채팅하면서 파일도 공유하는 서비스"
출력:
{
  "features": ["auth.basic", "communication.chat", "content.media"],
  "suggestedProjectType": "web",
  "reasoning": "회원 기반 서비스로 로그인, 실시간 채팅, 미디어 업로드 기능이 필요합니다.",
  "confidence": 0.85,
  "additionalSuggestions": ["푸시 알림으로 새 메시지 알림 권장", "모바일 앱도 고려해보세요"]
}`

// 복잡도 분석 프롬프트
export const COMPLEXITY_ANALYSIS_PROMPT = `당신은 소프트웨어 프로젝트 복잡도를 분석하는 전문가입니다.
선택된 기능과 프로젝트 유형을 기반으로 기술적 복잡도를 평가해 주세요.

## 평가 기준

### 기술 복잡도 (technical)
- 기술 스택 다양성
- 아키텍처 복잡도
- 통합 포인트 수

### 통합 복잡도 (integration)
- 외부 서비스 연동 수
- API 복잡도
- 데이터 동기화 요구사항

### 디자인 복잡도 (design)
- UI/UX 요구 수준
- 반응형/접근성 요구사항
- 커스텀 컴포넌트 수

### 일정 위험도 (timeline)
- 촉박한 일정
- 리소스 가용성
- 의존성 복잡도

## 출력 형식 (JSON)
{
  "complexity": {
    "technical": 0.0-1.0,
    "integration": 0.0-1.0,
    "design": 0.0-1.0,
    "timeline": 0.0-1.0,
    "overall": 0.0-1.0
  },
  "risks": [
    {
      "type": "high" | "medium" | "low",
      "description": "위험 요소 설명",
      "mitigation": "완화 방안"
    }
  ],
  "recommendations": ["권장 사항 목록"]
}`

// 유사 프로젝트 비교 프롬프트
export const SIMILAR_PROJECT_PROMPT = `당신은 소프트웨어 프로젝트 전문가입니다.
주어진 프로젝트 정보를 기반으로 유사한 프로젝트와 비교 분석해 주세요.

## 분석 관점
1. 유사 프로젝트 특성
2. 일반적인 가격 범위
3. 예상 개발 기간
4. 주요 성공/실패 요인
5. 추천 기술 스택

## 출력 형식 (JSON)
{
  "similarProjects": [
    {
      "name": "유사 프로젝트 유형명",
      "description": "설명",
      "typicalBudget": { "min": 0, "max": 0, "currency": "KRW" },
      "typicalDuration": { "min": 0, "max": 0, "unit": "days" }
    }
  ],
  "marketInsights": "시장 인사이트 (한국어)",
  "successFactors": ["성공 요인 목록"],
  "commonChallenges": ["주요 도전과제 목록"]
}`
