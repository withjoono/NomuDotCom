import type {
  ProjectType,
  ProjectTypeInfo,
  FeatureCategory,
  FeatureCategoryInfo,
  DesignTier,
  DesignTierInfo,
  Urgency,
  UrgencyInfo,
  MaintenanceTier,
  MaintenanceInfo,
  HostingTier,
  HostingInfo,
} from '@/types/estimate'

// 프로젝트 유형별 기본 가격
export const PROJECT_TYPES: Record<ProjectType, ProjectTypeInfo> = {
  simple: {
    id: 'simple',
    name: '단순 홈페이지',
    basePrice: 500_000,
    baseDays: 7,
    basePages: 5,
    description: '기업 소개형 정적 웹사이트',
    includes: ['반응형 디자인', '기본 SEO', '문의 양식', 'SNS 링크'],
    icon: '🏠',
  },
  web: {
    id: 'web',
    name: '웹 애플리케이션',
    basePrice: 3_000_000,
    baseDays: 30,
    basePages: 10,
    description: '동적 기능이 포함된 웹 서비스',
    includes: ['반응형 디자인', '관리자 페이지', 'DB 연동', 'API 개발'],
    icon: '🌐',
  },
  mobile: {
    id: 'mobile',
    name: '모바일 앱',
    basePrice: 5_000_000,
    baseDays: 45,
    basePages: 15,
    description: 'iOS/Android 네이티브 또는 크로스플랫폼 앱',
    includes: ['iOS/Android', '푸시 알림', '오프라인 지원', '앱스토어 등록'],
    icon: '📱',
  },
  hybrid: {
    id: 'hybrid',
    name: '웹 + 모바일',
    basePrice: 7_000_000,
    baseDays: 60,
    basePages: 20,
    description: '웹과 모바일 앱 동시 개발',
    includes: ['웹앱 전체', '모바일앱 전체', 'API 공유', '통합 관리'],
    icon: '📦',
  },
  ai: {
    id: 'ai',
    name: 'AI 솔루션',
    basePrice: 15_000_000,
    baseDays: 90,
    basePages: 10,
    description: 'AI/ML 기반 맞춤형 솔루션',
    includes: ['ML 모델 개발', '데이터 파이프라인', 'API 연동', '모니터링'],
    icon: '🤖',
  },
  ecommerce: {
    id: 'ecommerce',
    name: '쇼핑몰',
    basePrice: 8_000_000,
    baseDays: 60,
    basePages: 25,
    description: '결제 시스템이 포함된 이커머스 플랫폼',
    includes: ['상품 관리', '장바구니', '결제 연동', '주문 관리', '재고 관리'],
    icon: '🛒',
  },
}

// 추가 기능별 가격
export const FEATURES: Record<FeatureCategory, FeatureCategoryInfo> = {
  auth: {
    id: 'auth',
    name: '인증 & 사용자',
    icon: '🔐',
    features: {
      basic: { id: 'basic', name: '기본 로그인', price: 300_000, days: 2 },
      social: { id: 'social', name: '소셜 로그인', price: 500_000, days: 3, description: '카카오, 네이버, 구글 등' },
      oauth: { id: 'oauth', name: 'OAuth 2.0', price: 700_000, days: 4, description: '기업용 SSO 연동' },
    },
  },
  payment: {
    id: 'payment',
    name: '결제',
    icon: '💳',
    features: {
      domestic: { id: 'domestic', name: '국내 결제 (PG)', price: 800_000, days: 5, description: '토스페이먼츠, 아임포트 등' },
      international: { id: 'international', name: '해외 결제', price: 1_200_000, days: 7, description: 'Stripe, PayPal 등' },
      subscription: { id: 'subscription', name: '정기 결제', price: 1_000_000, days: 6, description: '구독형 결제 시스템' },
    },
  },
  communication: {
    id: 'communication',
    name: '커뮤니케이션',
    icon: '💬',
    features: {
      chat: { id: 'chat', name: '실시간 채팅', price: 600_000, days: 5, description: '1:1 또는 그룹 채팅' },
      video: { id: 'video', name: '화상 통화', price: 1_500_000, days: 10, description: 'WebRTC 기반' },
      notification: { id: 'notification', name: '푸시 알림', price: 400_000, days: 3, description: '웹/앱 푸시 알림' },
    },
  },
  content: {
    id: 'content',
    name: '콘텐츠',
    icon: '📝',
    features: {
      cms: { id: 'cms', name: 'CMS (콘텐츠 관리)', price: 500_000, days: 4, description: '콘텐츠 작성/편집/발행' },
      editor: { id: 'editor', name: '리치 텍스트 에디터', price: 300_000, days: 2, description: 'WYSIWYG 에디터' },
      media: { id: 'media', name: '미디어 업로드', price: 400_000, days: 3, description: '이미지/동영상 업로드' },
    },
  },
  analytics: {
    id: 'analytics',
    name: '분석 & 리포트',
    icon: '📊',
    features: {
      basic: { id: 'basic', name: '기본 분석', price: 300_000, days: 2, description: '방문자/사용량 통계' },
      advanced: { id: 'advanced', name: '고급 분석 대시보드', price: 800_000, days: 5, description: '커스텀 차트/리포트' },
      export: { id: 'export', name: '리포트 내보내기', price: 400_000, days: 3, description: 'PDF/Excel 다운로드' },
    },
  },
  integration: {
    id: 'integration',
    name: '통합',
    icon: '🔗',
    features: {
      api: { id: 'api', name: 'API 연동', price: 300_000, days: 2, description: '외부 서비스 API 연동' },
      crm: { id: 'crm', name: 'CRM 연동', price: 600_000, days: 4, description: 'Salesforce, HubSpot 등' },
      erp: { id: 'erp', name: 'ERP 연동', price: 1_000_000, days: 7, description: '기업용 시스템 연동' },
    },
  },
  marketing: {
    id: 'marketing',
    name: 'SEO & 마케팅',
    icon: '📈',
    features: {
      seo: { id: 'seo', name: 'SEO 최적화', price: 300_000, days: 2, description: '검색엔진 최적화' },
      analytics_setup: { id: 'analytics_setup', name: 'GA4 설정', price: 200_000, days: 1, description: 'Google Analytics 연동' },
      marketing_tools: { id: 'marketing_tools', name: '마케팅 도구 연동', price: 400_000, days: 3, description: '광고/마케팅 픽셀 등' },
    },
  },
  security: {
    id: 'security',
    name: '보안',
    icon: '🛡️',
    features: {
      ssl: { id: 'ssl', name: 'SSL 인증서', price: 100_000, days: 1, description: 'HTTPS 보안' },
      encryption: { id: 'encryption', name: '데이터 암호화', price: 500_000, days: 3, description: '민감 정보 암호화' },
      audit: { id: 'audit', name: '보안 감사', price: 1_000_000, days: 5, description: '취약점 점검/보안 강화' },
    },
  },
}

// 디자인 등급
export const DESIGN_TIERS: Record<DesignTier, DesignTierInfo> = {
  basic: {
    id: 'basic',
    name: '기본',
    multiplier: 1.0,
    description: '템플릿 기반 기본 디자인',
    includes: ['기본 레이아웃', '표준 컴포넌트', '1차 수정'],
  },
  standard: {
    id: 'standard',
    name: '표준',
    multiplier: 1.3,
    description: '맞춤형 UI/UX 디자인',
    includes: ['커스텀 디자인', '와이어프레임', '2차 수정', '스타일 가이드'],
  },
  premium: {
    id: 'premium',
    name: '프리미엄',
    multiplier: 1.6,
    description: '고급 브랜딩 디자인',
    includes: ['브랜드 아이덴티티', '인터랙션 디자인', '3차 수정', '디자인 시스템'],
  },
}

// 긴급도
export const URGENCY_OPTIONS: Record<Urgency, UrgencyInfo> = {
  normal: {
    id: 'normal',
    label: '일반',
    multiplier: 1.0,
    daysReduction: 0,
    description: '표준 일정으로 진행',
  },
  fast: {
    id: 'fast',
    label: '빠른 (30% 단축)',
    multiplier: 1.3,
    daysReduction: 0.3,
    description: '일정을 30% 단축하여 진행',
  },
  urgent: {
    id: 'urgent',
    label: '긴급 (50% 단축)',
    multiplier: 1.5,
    daysReduction: 0.5,
    description: '일정을 50% 단축하여 긴급 진행',
  },
}

// 유지보수 옵션
export const MAINTENANCE_OPTIONS: Record<MaintenanceTier, MaintenanceInfo> = {
  none: { id: 'none', label: '없음', price: 0 },
  basic: {
    id: 'basic',
    label: '기본 (월)',
    price: 200_000,
    description: '버그 수정, 소규모 업데이트',
  },
  standard: {
    id: 'standard',
    label: '표준 (월)',
    price: 500_000,
    description: '기본 + 기능 추가',
  },
  premium: {
    id: 'premium',
    label: '프리미엄 (월)',
    price: 1_000_000,
    description: '24/7 지원, 우선 대응',
  },
}

// 호스팅 옵션
export const HOSTING_OPTIONS: Record<HostingTier, HostingInfo> = {
  none: { id: 'none', label: '고객 자체', price: 0 },
  basic: {
    id: 'basic',
    label: '기본 (월)',
    price: 50_000,
    specs: '2GB RAM, 50GB SSD',
  },
  standard: {
    id: 'standard',
    label: '표준 (월)',
    price: 150_000,
    specs: '4GB RAM, 100GB SSD',
  },
  premium: {
    id: 'premium',
    label: '고급 (월)',
    price: 300_000,
    specs: '8GB RAM, 200GB SSD, CDN',
  },
}

// 추가 비용 상수
export const ADDITIONAL_COSTS = {
  extraPagePrice: 150_000, // 페이지당 추가 비용
  extraPageDays: 0.5, // 페이지당 추가 소요일
  vatRate: 0.1, // 부가세율 10%
}

// 위저드 단계 정보
export const WIZARD_STEPS = [
  { id: 'project-type', label: '프로젝트 유형', shortLabel: '유형' },
  { id: 'features', label: '추가 기능', shortLabel: '기능' },
  { id: 'design', label: '디자인 & 페이지', shortLabel: '디자인' },
  { id: 'timeline', label: '일정', shortLabel: '일정' },
  { id: 'client-info', label: '고객 정보', shortLabel: '정보' },
  { id: 'summary', label: '견적 확인', shortLabel: '완료' },
] as const
