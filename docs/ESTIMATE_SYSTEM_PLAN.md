# 외주 개발 자동 견적서 시스템 구현 계획서

> **프로젝트**: 거북닷컴 자동 견적 시스템
> **버전**: v2.0
> **작성일**: 2024년 12월
> **기술 스택**: Next.js 15 + React 19 + TypeScript + Tailwind CSS + shadcn/ui

---

## 1. 프로젝트 개요

### 1.1 목적
클라이언트의 프로젝트 요구사항을 입력받아 **자동으로 비용, 시간, 항목 등을 계산**하고 **견적서를 생성(PDF)** 하는 웹 애플리케이션 개발

### 1.2 타겟 사용자
| 사용자 유형 | 역할 | 주요 기능 |
|------------|------|----------|
| **거북닷컴 관리자** | 견적 생성자 | 견적 생성, 템플릿 관리, 발송 |
| **클라이언트** | 견적 요청자 | 셀프 견적 계산, 문의 |

### 1.3 현재 상태 vs 목표

| 구분 | 현재 (v1.0) | 목표 (v2.0) |
|------|-------------|-------------|
| 견적 계산 | 기본 4단계 폼 | 상세 다단계 폼 + AI 추천 |
| 저장 | localStorage (미연동) | DB + 히스토리 관리 |
| 출력 | 화면 표시만 | PDF 생성 + 이메일 발송 |
| 관리 | 없음 | 관리자 대시보드 |
| 인증 | 없음 | 선택적 로그인 |

---

## 2. 핵심 기능 정의

### 2.1 기능 목록 (우선순위별)

#### Phase 1: MVP (필수 기능)
| ID | 기능 | 설명 | 복잡도 |
|----|------|------|--------|
| F01 | 프로젝트 유형 선택 | 웹/모바일/AI/홈페이지 | ★☆☆ |
| F02 | 상세 요구사항 입력 | 기능별 체크리스트 | ★★☆ |
| F03 | 자동 비용 계산 | 공식 기반 실시간 계산 | ★★☆ |
| F04 | 견적서 미리보기 | 상세 내역 시각화 | ★★☆ |
| F05 | PDF 견적서 생성 | 브랜딩 포함 PDF | ★★★ |
| F06 | 견적 히스토리 | localStorage 저장/조회 | ★☆☆ |

#### Phase 2: 확장 기능
| ID | 기능 | 설명 | 복잡도 |
|----|------|------|--------|
| F07 | 이메일 발송 | 견적서 자동 발송 | ★★☆ |
| F08 | 클라이언트 정보 관리 | 회사명, 담당자, 연락처 | ★☆☆ |
| F09 | 견적 템플릿 | 커스텀 템플릿 저장 | ★★☆ |
| F10 | 견적 비교 | 이전 견적과 비교 | ★★☆ |

#### Phase 3: 고급 기능
| ID | 기능 | 설명 | 복잡도 |
|----|------|------|--------|
| F11 | 관리자 대시보드 | 견적 통계/분석 | ★★★ |
| F12 | 사용자 인증 | 로그인/회원가입 | ★★★ |
| F13 | 전자 서명 | 견적 승인 워크플로 | ★★★ |
| F14 | 분석 차트 | Chart.js 시각화 | ★★☆ |
| F15 | AI 시간 추정 | 기능별 자동 시간 예측 | ★★★ |

---

## 3. 가격 체계 설계

### 3.1 프로젝트 유형별 기본가

```typescript
const PROJECT_TYPES = {
  simple: {
    name: '단순 홈페이지',
    basePrice: 500_000,      // 50만원
    baseDays: 7,
    basePages: 5,
    description: '기업 소개형 정적 웹사이트',
    includes: ['반응형 디자인', '기본 SEO', '문의 양식', 'SNS 링크']
  },
  web: {
    name: '웹 애플리케이션',
    basePrice: 3_000_000,    // 300만원
    baseDays: 30,
    basePages: 10,
    description: '동적 기능이 포함된 웹 서비스',
    includes: ['반응형 디자인', '관리자 페이지', 'DB 연동', 'API 개발']
  },
  mobile: {
    name: '모바일 앱',
    basePrice: 5_000_000,    // 500만원
    baseDays: 45,
    basePages: 15,
    description: 'iOS/Android 네이티브 또는 크로스플랫폼 앱',
    includes: ['iOS/Android', '푸시 알림', '오프라인 지원', '앱스토어 등록']
  },
  hybrid: {
    name: '웹 + 모바일',
    basePrice: 7_000_000,    // 700만원
    baseDays: 60,
    basePages: 20,
    description: '웹과 모바일 앱 동시 개발',
    includes: ['웹앱 전체', '모바일앱 전체', 'API 공유', '통합 관리']
  },
  ai: {
    name: 'AI 솔루션',
    basePrice: 15_000_000,   // 1,500만원
    baseDays: 90,
    basePages: 10,
    description: 'AI/ML 기반 맞춤형 솔루션',
    includes: ['ML 모델 개발', '데이터 파이프라인', 'API 연동', '모니터링']
  },
  ecommerce: {
    name: '쇼핑몰',
    basePrice: 8_000_000,    // 800만원
    baseDays: 60,
    basePages: 25,
    description: '결제 시스템이 포함된 이커머스 플랫폼',
    includes: ['상품 관리', '장바구니', '결제 연동', '주문 관리', '재고 관리']
  }
}
```

### 3.2 추가 기능별 가격

```typescript
const FEATURES = {
  // 인증 & 사용자
  auth: {
    basic: { name: '기본 로그인', price: 300_000, days: 2 },
    social: { name: '소셜 로그인', price: 500_000, days: 3 },
    oauth: { name: 'OAuth 2.0', price: 700_000, days: 4 }
  },

  // 결제
  payment: {
    domestic: { name: '국내 결제 (PG)', price: 800_000, days: 5 },
    international: { name: '해외 결제', price: 1_200_000, days: 7 },
    subscription: { name: '정기 결제', price: 1_000_000, days: 6 }
  },

  // 커뮤니케이션
  communication: {
    chat: { name: '실시간 채팅', price: 600_000, days: 5 },
    video: { name: '화상 통화', price: 1_500_000, days: 10 },
    notification: { name: '푸시 알림', price: 400_000, days: 3 }
  },

  // 콘텐츠
  content: {
    cms: { name: 'CMS (콘텐츠 관리)', price: 500_000, days: 4 },
    editor: { name: '리치 텍스트 에디터', price: 300_000, days: 2 },
    media: { name: '미디어 업로드', price: 400_000, days: 3 }
  },

  // 분석 & 리포트
  analytics: {
    basic: { name: '기본 분석', price: 300_000, days: 2 },
    advanced: { name: '고급 분석 대시보드', price: 800_000, days: 5 },
    export: { name: '리포트 내보내기', price: 400_000, days: 3 }
  },

  // 통합
  integration: {
    api: { name: 'API 연동', price: 300_000, days: 2 },
    crm: { name: 'CRM 연동', price: 600_000, days: 4 },
    erp: { name: 'ERP 연동', price: 1_000_000, days: 7 }
  },

  // SEO & 마케팅
  marketing: {
    seo: { name: 'SEO 최적화', price: 300_000, days: 2 },
    analytics_setup: { name: 'GA4 설정', price: 200_000, days: 1 },
    marketing_tools: { name: '마케팅 도구 연동', price: 400_000, days: 3 }
  },

  // 보안
  security: {
    ssl: { name: 'SSL 인증서', price: 100_000, days: 1 },
    encryption: { name: '데이터 암호화', price: 500_000, days: 3 },
    audit: { name: '보안 감사', price: 1_000_000, days: 5 }
  }
}
```

### 3.3 디자인 등급

```typescript
const DESIGN_TIERS = {
  basic: {
    name: '기본',
    multiplier: 1.0,
    description: '템플릿 기반 기본 디자인',
    includes: ['기본 레이아웃', '표준 컴포넌트', '1차 수정']
  },
  standard: {
    name: '표준',
    multiplier: 1.3,
    description: '맞춤형 UI/UX 디자인',
    includes: ['커스텀 디자인', '와이어프레임', '2차 수정', '스타일 가이드']
  },
  premium: {
    name: '프리미엄',
    multiplier: 1.6,
    description: '고급 브랜딩 디자인',
    includes: ['브랜드 아이덴티티', '인터랙션 디자인', '3차 수정', '디자인 시스템']
  }
}
```

### 3.4 추가 비용 요소

```typescript
const ADDITIONAL_COSTS = {
  // 추가 페이지
  extraPage: 150_000,  // 페이지당

  // 긴급 개발 (일정 단축)
  urgency: {
    normal: { multiplier: 1.0, label: '일반' },
    fast: { multiplier: 1.3, label: '빠른 (30% 단축)' },
    urgent: { multiplier: 1.5, label: '긴급 (50% 단축)' }
  },

  // 유지보수
  maintenance: {
    none: { price: 0, label: '없음' },
    basic: { price: 200_000, label: '기본 (월)', description: '버그 수정, 소규모 업데이트' },
    standard: { price: 500_000, label: '표준 (월)', description: '기본 + 기능 추가' },
    premium: { price: 1_000_000, label: '프리미엄 (월)', description: '24/7 지원, 우선 대응' }
  },

  // 호스팅/서버
  hosting: {
    none: { price: 0, label: '고객 자체' },
    basic: { price: 50_000, label: '기본 (월)', specs: '2GB RAM, 50GB' },
    standard: { price: 150_000, label: '표준 (월)', specs: '4GB RAM, 100GB' },
    premium: { price: 300_000, label: '고급 (월)', specs: '8GB RAM, 200GB, CDN' }
  }
}
```

### 3.5 견적 계산 공식

```typescript
function calculateEstimate(input: EstimateInput): EstimateResult {
  // 1. 기본 가격
  const project = PROJECT_TYPES[input.projectType]
  let basePrice = project.basePrice
  let baseDays = project.baseDays

  // 2. 추가 기능 비용
  let featurePrice = 0
  let featureDays = 0
  input.features.forEach(feature => {
    featurePrice += feature.price
    featureDays += feature.days
  })

  // 3. 추가 페이지 비용
  const extraPages = Math.max(0, input.pageCount - project.basePages)
  const extraPagePrice = extraPages * ADDITIONAL_COSTS.extraPage
  const extraPageDays = extraPages * 0.5  // 페이지당 0.5일

  // 4. 디자인 등급 적용
  const designMultiplier = DESIGN_TIERS[input.designTier].multiplier

  // 5. 긴급도 적용
  const urgencyMultiplier = ADDITIONAL_COSTS.urgency[input.urgency].multiplier

  // 6. 소계 계산
  const subtotal = (basePrice + featurePrice + extraPagePrice) * designMultiplier

  // 7. 부가세 (10%)
  const vat = subtotal * 0.1

  // 8. 최종 금액
  const total = (subtotal + vat) * urgencyMultiplier

  // 9. 예상 기간
  const totalDays = Math.ceil((baseDays + featureDays + extraPageDays) / urgencyMultiplier)

  return {
    breakdown: {
      basePrice,
      featurePrice,
      extraPagePrice,
      designMultiplier,
      urgencyMultiplier,
      subtotal,
      vat,
      total
    },
    timeline: {
      baseDays,
      featureDays,
      extraPageDays,
      totalDays
    },
    details: [...] // 상세 내역
  }
}
```

---

## 4. 기술 아키텍처

### 4.1 기술 스택

| 계층 | 기술 | 선택 이유 |
|------|------|----------|
| **프론트엔드** | Next.js 15 + React 19 | 현재 프로젝트 스택, SSR/SSG 지원 |
| **스타일링** | Tailwind CSS + shadcn/ui | 현재 프로젝트 스택, 일관된 디자인 |
| **애니메이션** | Framer Motion | 현재 프로젝트 스택 |
| **상태관리** | Zustand | 가볍고 TypeScript 친화적 |
| **폼 관리** | React Hook Form + Zod | 타입 안전한 폼 검증 |
| **PDF 생성** | @react-pdf/renderer | React 기반 PDF 생성 |
| **이메일** | Resend | 개발자 친화적 이메일 API |
| **데이터베이스** | Supabase (PostgreSQL) | 무료 티어, 실시간 지원 |
| **인증** | NextAuth.js | Next.js 네이티브 인증 |
| **차트** | Recharts | React 기반, shadcn 호환 |
| **배포** | Vercel | Next.js 최적화 |

### 4.2 디렉토리 구조 (확장)

```
app/
├── estimate/
│   ├── page.tsx                 # 견적 계산기 메인
│   ├── result/[id]/page.tsx     # 견적 결과 상세
│   └── history/page.tsx         # 견적 히스토리
├── api/
│   ├── estimate/
│   │   ├── calculate/route.ts   # 견적 계산 API
│   │   ├── save/route.ts        # 견적 저장 API
│   │   └── [id]/route.ts        # 개별 견적 CRUD
│   ├── pdf/
│   │   └── generate/route.ts    # PDF 생성 API
│   └── email/
│       └── send/route.ts        # 이메일 발송 API
├── admin/
│   ├── dashboard/page.tsx       # 관리자 대시보드
│   ├── estimates/page.tsx       # 견적 관리
│   └── settings/page.tsx        # 설정
└── actions/
    ├── estimate-actions.ts      # Server Actions
    └── email-actions.ts

components/
├── estimate/
│   ├── estimate-wizard.tsx      # 메인 위저드 컴포넌트
│   ├── steps/
│   │   ├── project-type-step.tsx
│   │   ├── features-step.tsx
│   │   ├── design-step.tsx
│   │   ├── timeline-step.tsx
│   │   ├── client-info-step.tsx
│   │   └── summary-step.tsx
│   ├── estimate-preview.tsx     # 견적서 미리보기
│   ├── estimate-pdf.tsx         # PDF 템플릿
│   └── estimate-comparison.tsx  # 견적 비교
├── admin/
│   ├── estimate-table.tsx
│   ├── analytics-chart.tsx
│   └── settings-form.tsx
└── ui/
    └── ... (기존 shadcn 컴포넌트)

lib/
├── estimate/
│   ├── calculator.ts            # 견적 계산 로직
│   ├── pricing-data.ts          # 가격 데이터
│   └── validators.ts            # 입력 검증
├── pdf/
│   └── generator.ts             # PDF 생성 유틸
├── email/
│   └── templates.ts             # 이메일 템플릿
├── storage.ts                   # localStorage 헬퍼
└── utils.ts

types/
├── estimate.ts                  # 견적 관련 타입
├── client.ts                    # 클라이언트 정보 타입
└── admin.ts                     # 관리자 관련 타입

hooks/
├── use-estimate.ts              # 견적 상태 관리
├── use-estimate-history.ts      # 히스토리 관리
└── use-pdf-generator.ts         # PDF 생성 훅
```

### 4.3 데이터베이스 스키마

```sql
-- 클라이언트 정보
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name VARCHAR(255),
  contact_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 견적서
CREATE TABLE estimates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES clients(id),
  estimate_number VARCHAR(20) UNIQUE NOT NULL,  -- EST-2024-0001

  -- 프로젝트 정보
  project_type VARCHAR(50) NOT NULL,
  project_name VARCHAR(255),
  project_description TEXT,

  -- 가격 정보
  base_price INTEGER NOT NULL,
  feature_price INTEGER DEFAULT 0,
  extra_page_price INTEGER DEFAULT 0,
  design_multiplier DECIMAL(3,2) DEFAULT 1.0,
  urgency_multiplier DECIMAL(3,2) DEFAULT 1.0,
  subtotal INTEGER NOT NULL,
  vat INTEGER NOT NULL,
  total INTEGER NOT NULL,

  -- 일정 정보
  estimated_days INTEGER NOT NULL,
  start_date DATE,
  end_date DATE,

  -- 상태
  status VARCHAR(20) DEFAULT 'draft',  -- draft, sent, viewed, approved, rejected

  -- 메타데이터
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  sent_at TIMESTAMP,
  viewed_at TIMESTAMP,
  approved_at TIMESTAMP
);

-- 견적 상세 항목
CREATE TABLE estimate_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  estimate_id UUID REFERENCES estimates(id) ON DELETE CASCADE,
  category VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  days INTEGER DEFAULT 0,
  quantity INTEGER DEFAULT 1,
  sort_order INTEGER DEFAULT 0
);

-- 견적 히스토리 (변경 이력)
CREATE TABLE estimate_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  estimate_id UUID REFERENCES estimates(id) ON DELETE CASCADE,
  action VARCHAR(50) NOT NULL,  -- created, updated, sent, viewed, approved
  changes JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  created_by VARCHAR(255)
);
```

### 4.4 API 설계

```typescript
// RESTful API 엔드포인트

// 견적 관련
POST   /api/estimate/calculate     // 견적 계산 (저장 안함)
POST   /api/estimate/save          // 견적 저장
GET    /api/estimate               // 견적 목록
GET    /api/estimate/[id]          // 견적 상세
PUT    /api/estimate/[id]          // 견적 수정
DELETE /api/estimate/[id]          // 견적 삭제

// PDF 관련
POST   /api/pdf/generate           // PDF 생성
GET    /api/pdf/[id]               // PDF 다운로드

// 이메일 관련
POST   /api/email/send             // 견적서 이메일 발송

// 클라이언트 관련
GET    /api/client                 // 클라이언트 목록
POST   /api/client                 // 클라이언트 등록
GET    /api/client/[id]            // 클라이언트 상세

// 관리자 관련
GET    /api/admin/stats            // 통계 데이터
GET    /api/admin/analytics        // 분석 데이터
```

---

## 5. UI/UX 설계

### 5.1 견적 위저드 플로우

```
┌─────────────────────────────────────────────────────────────┐
│                    견적 계산기 위저드                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ① ──── ② ──── ③ ──── ④ ──── ⑤ ──── ⑥                    │
│  유형   기능   디자인  일정   정보   완료                    │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                     │   │
│  │              [현재 단계 컨텐츠]                      │   │
│  │                                                     │   │
│  │                                                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  예상 견적: ₩3,500,000 (VAT 포함)                   │   │
│  │  예상 기간: 30일                                    │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  [이전]                                         [다음]      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 단계별 화면 구성

#### Step 1: 프로젝트 유형 선택
```
┌─────────────────────────────────────────────────────────────┐
│  어떤 프로젝트를 진행하시나요?                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   🌐 웹앱    │  │  📱 모바일   │  │   🤖 AI     │      │
│  │   300만원~   │  │   500만원~   │  │  1,500만원~  │      │
│  │              │  │              │  │              │      │
│  │  ○ 선택     │  │  ○ 선택     │  │  ○ 선택     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  🏠 홈페이지 │  │  🛒 쇼핑몰   │  │  📦 웹+앱   │      │
│  │    50만원~   │  │   800만원~   │  │   700만원~   │      │
│  │              │  │              │  │              │      │
│  │  ○ 선택     │  │  ○ 선택     │  │  ○ 선택     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Step 2: 기능 선택
```
┌─────────────────────────────────────────────────────────────┐
│  필요한 기능을 선택해주세요                                  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  🔐 인증                                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ☑ 기본 로그인 (+30만원)                              │   │
│  │ ☐ 소셜 로그인 (+50만원)                              │   │
│  │ ☐ OAuth 2.0 (+70만원)                               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  💳 결제                                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ☐ 국내 결제 (+80만원)                                │   │
│  │ ☐ 해외 결제 (+120만원)                               │   │
│  │ ☐ 정기 결제 (+100만원)                               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  💬 커뮤니케이션                                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ☐ 실시간 채팅 (+60만원)                              │   │
│  │ ☐ 화상 통화 (+150만원)                               │   │
│  │ ☑ 푸시 알림 (+40만원)                                │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Step 3: 디자인 & 페이지
```
┌─────────────────────────────────────────────────────────────┐
│  디자인 등급과 페이지 수를 선택해주세요                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  디자인 등급                                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   기본       │  │   표준       │  │  프리미엄    │      │
│  │   ×1.0      │  │   ×1.3      │  │   ×1.6      │      │
│  │              │  │              │  │              │      │
│  │ • 템플릿기반 │  │ • 맞춤 UI/UX │  │ • 브랜드 ID │      │
│  │ • 기본 컴포넌│  │ • 와이어프레임│  │ • 인터랙션  │      │
│  │ • 1차 수정   │  │ • 2차 수정   │  │ • 디자인시스템│     │
│  │              │  │              │  │              │      │
│  │  ● 선택     │  │  ○ 선택     │  │  ○ 선택     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                             │
│  페이지 수                                                  │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  기본 10페이지 포함                                  │   │
│  │  추가 페이지: [  5  ] 페이지 (+75만원)               │   │
│  │              [-] ━━━━━━━●━━━━ [+]                    │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Step 4: 일정 & 긴급도
```
┌─────────────────────────────────────────────────────────────┐
│  개발 일정을 선택해주세요                                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  긴급도                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   일반       │  │   빠른       │  │   긴급       │      │
│  │   ×1.0      │  │   ×1.3      │  │   ×1.5      │      │
│  │              │  │              │  │              │      │
│  │  45일       │  │  35일       │  │  23일       │      │
│  │              │  │              │  │              │      │
│  │  ● 선택     │  │  ○ 선택     │  │  ○ 선택     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                             │
│  희망 시작일                                                │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  📅 2024년 1월 15일                                 │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  예상 완료일: 2024년 3월 1일                                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Step 5: 클라이언트 정보
```
┌─────────────────────────────────────────────────────────────┐
│  고객 정보를 입력해주세요 (선택)                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  회사명 (선택)                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  (주)ABC 테크놀로지                                  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  담당자명 *                                                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  홍길동                                              │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  이메일 *                                                   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  hong@abc.com                                        │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  연락처                                                     │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  010-1234-5678                                       │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  프로젝트 설명                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  배달 서비스 플랫폼 개발을 원합니다...               │   │
│  │                                                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Step 6: 견적 요약
```
┌─────────────────────────────────────────────────────────────┐
│  📋 견적서 미리보기                          [PDF 다운로드] │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  거북닷컴                                                   │
│  견적서 번호: EST-2024-0042                                 │
│  작성일: 2024년 12월 19일                                   │
│                                                             │
│  ─────────────────────────────────────────────────────     │
│  수신: (주)ABC 테크놀로지 / 홍길동                          │
│  프로젝트: 배달 서비스 플랫폼                               │
│  ─────────────────────────────────────────────────────     │
│                                                             │
│  항목                                        금액           │
│  ─────────────────────────────────────────────────────     │
│  웹 애플리케이션 기본                     3,000,000원      │
│  기본 로그인                               300,000원       │
│  푸시 알림                                 400,000원       │
│  추가 페이지 (5개)                         750,000원       │
│  ─────────────────────────────────────────────────────     │
│  소계                                     4,450,000원      │
│  디자인 (기본 ×1.0)                              ×1.0      │
│  긴급도 (일반 ×1.0)                              ×1.0      │
│  ─────────────────────────────────────────────────────     │
│  공급가액                                 4,450,000원      │
│  부가세 (10%)                               445,000원      │
│  ─────────────────────────────────────────────────────     │
│  총 견적 금액                             4,895,000원      │
│  ─────────────────────────────────────────────────────     │
│                                                             │
│  예상 개발 기간: 35일 (2024.01.15 ~ 2024.02.19)            │
│                                                             │
│  ┌────────────────────┐  ┌────────────────────┐            │
│  │  📧 이메일 발송    │  │  📞 상담 요청      │            │
│  └────────────────────┘  └────────────────────┘            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 5.3 PDF 견적서 템플릿

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  🐢 거북닷컴                                         │   │
│  │  www.geobuk.com | contact@geobuk.com                │   │
│  │  서울시 강남구 테헤란로 123                          │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│                       견  적  서                            │
│                                                             │
│  견적번호: EST-2024-0042              작성일: 2024.12.19   │
│  유효기간: 견적일로부터 30일                                │
│                                                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                                             │
│  【 수 신 】                                                │
│  회사명: (주)ABC 테크놀로지                                 │
│  담당자: 홍길동                                             │
│  이메일: hong@abc.com                                       │
│  연락처: 010-1234-5678                                      │
│                                                             │
│  【 프로젝트 개요 】                                        │
│  프로젝트명: 배달 서비스 플랫폼                             │
│  유형: 웹 애플리케이션                                      │
│  예상 기간: 35일 (2024.01.15 ~ 2024.02.19)                 │
│                                                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                                             │
│  【 견적 내역 】                                            │
│  ┌────────────────────────────────────────────────────┐   │
│  │ 구분          │ 항목              │ 금액           │   │
│  ├────────────────────────────────────────────────────┤   │
│  │ 기본개발      │ 웹앱 기본         │   3,000,000원  │   │
│  │ 추가기능      │ 기본 로그인       │     300,000원  │   │
│  │               │ 푸시 알림         │     400,000원  │   │
│  │ 추가페이지    │ 5페이지           │     750,000원  │   │
│  ├────────────────────────────────────────────────────┤   │
│  │ 소계                              │   4,450,000원  │   │
│  │ 부가세 (10%)                      │     445,000원  │   │
│  ├────────────────────────────────────────────────────┤   │
│  │ 총 견적 금액                      │   4,895,000원  │   │
│  └────────────────────────────────────────────────────┘   │
│                                                             │
│  【 결제 조건 】                                            │
│  • 계약금: 30% (착수 시)                                    │
│  • 중도금: 40% (중간 검수 후)                               │
│  • 잔금: 30% (최종 납품 후)                                 │
│                                                             │
│  【 포함 사항 】                                            │
│  • 기획 및 설계 문서                                        │
│  • 소스 코드 및 배포                                        │
│  • 1개월 무상 유지보수                                      │
│  • 사용자 매뉴얼                                            │
│                                                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                                             │
│  본 견적서의 내용에 동의합니다.                             │
│                                                             │
│  서명: _____________________    날짜: _______________      │
│                                                             │
│  거북닷컴 │ 사업자등록번호: 123-45-67890                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 6. 개발 일정

### 6.1 Phase 1: MVP (4주)

| 주차 | 작업 | 산출물 |
|------|------|--------|
| **1주차** | 프로젝트 설정 & 기본 구조 | 디렉토리 구조, 타입 정의, 가격 데이터 |
| **2주차** | 견적 위저드 UI | 6단계 폼, 실시간 계산, 상태관리 |
| **3주차** | PDF 생성 & 미리보기 | PDF 템플릿, 다운로드 기능 |
| **4주차** | 히스토리 & 테스트 | localStorage 연동, 단위 테스트 |

### 6.2 Phase 2: 확장 (3주)

| 주차 | 작업 | 산출물 |
|------|------|--------|
| **5주차** | 이메일 발송 | Resend 연동, 이메일 템플릿 |
| **6주차** | 클라이언트 관리 | 정보 저장, 재사용 |
| **7주차** | 견적 비교 & 템플릿 | 비교 기능, 템플릿 저장 |

### 6.3 Phase 3: 고급 (4주)

| 주차 | 작업 | 산출물 |
|------|------|--------|
| **8주차** | DB 연동 | Supabase 설정, 마이그레이션 |
| **9주차** | 관리자 대시보드 | 통계, 목록, 관리 |
| **10주차** | 인증 시스템 | NextAuth 연동, 권한 관리 |
| **11주차** | 분석 & 최적화 | 차트, 성능 최적화, 배포 |

---

## 7. 테스트 계획

### 7.1 테스트 범위

| 유형 | 도구 | 대상 |
|------|------|------|
| 단위 테스트 | Vitest | 계산 로직, 유틸 함수 |
| 컴포넌트 테스트 | Testing Library | UI 컴포넌트 |
| E2E 테스트 | Playwright | 전체 사용자 플로우 |
| 성능 테스트 | Lighthouse | 로딩 속도, 접근성 |

### 7.2 주요 테스트 케이스

```typescript
// 견적 계산 로직 테스트
describe('calculateEstimate', () => {
  it('기본 웹앱 견적을 올바르게 계산한다', () => {
    const input = { projectType: 'web', features: [], pageCount: 10 }
    const result = calculateEstimate(input)
    expect(result.breakdown.total).toBe(3_300_000) // 300만 + VAT
  })

  it('추가 기능 비용을 올바르게 합산한다', () => { ... })
  it('디자인 등급 배수를 올바르게 적용한다', () => { ... })
  it('긴급도 배수를 올바르게 적용한다', () => { ... })
  it('예상 기간을 올바르게 계산한다', () => { ... })
})

// E2E 테스트
test('전체 견적 생성 플로우', async ({ page }) => {
  await page.goto('/estimate')
  await page.click('[data-type="web"]')
  await page.click('button:text("다음")')
  // ... 각 단계 진행
  await expect(page.locator('.total-price')).toContainText('4,895,000')
})
```

---

## 8. 배포 및 운영

### 8.1 배포 환경

| 환경 | URL | 용도 |
|------|-----|------|
| 개발 | localhost:3000 | 로컬 개발 |
| 스테이징 | staging.geobuk.com | 테스트 |
| 프로덕션 | geobuk.com | 실 서비스 |

### 8.2 CI/CD 파이프라인

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build
      - uses: vercel/actions/deploy@v1
```

### 8.3 모니터링

- **에러 추적**: Sentry
- **분석**: Google Analytics 4, Vercel Analytics
- **성능**: Vercel Speed Insights
- **업타임**: UptimeRobot

---

## 9. 향후 확장 계획

### 9.1 단기 (3-6개월)
- [ ] 다중 통화 지원 (USD, JPY)
- [ ] 반복 견적 (템플릿 기반 빠른 생성)
- [ ] CRM 연동 (Google Sheets, Notion)

### 9.2 중기 (6-12개월)
- [ ] AI 기반 시간 추정
- [ ] 전자 서명 (DocuSign 연동)
- [ ] 모바일 앱 버전

### 9.3 장기 (1년 이상)
- [ ] 오픈소스 공개
- [ ] 화이트라벨 솔루션
- [ ] SaaS 플랫폼화

---

## 10. 부록

### 10.1 참고 자료
- [Invoicerr](https://github.com/invoicerr) - 오픈소스 견적/인보이스 시스템
- [Cacheflow](https://cacheflow.io) - 자동화 가이드
- [shadcn/ui](https://ui.shadcn.com) - UI 컴포넌트

### 10.2 용어 정의
| 용어 | 정의 |
|------|------|
| 견적서 | 프로젝트 비용 및 조건을 명시한 문서 |
| MVP | 최소 기능 제품 (Minimum Viable Product) |
| VAT | 부가가치세 (10%) |

---

**문서 버전**: 1.0
**최종 수정**: 2024년 12월 19일
**작성자**: Claude Code
