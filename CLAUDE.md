# CLAUDE.md

이 파일은 Claude Code (claude.ai/code)가 이 저장소에서 작업할 때 참고하는 가이드입니다.

## 프로젝트 개요

노무닷컴 - Next.js 15, React 19, TypeScript로 구축된 노무 분야 전문 소프트웨어 개발 회사 웹사이트. 기업 인사관리 시스템, 노무관리 플랫폼, 노동법 AI 솔루션 개발 서비스를 소개합니다.

## 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start

# 린트 실행
npm run lint
```

## 아키텍처

### 기술 스택
- **Next.js 15** App Router (React 19)
- **TypeScript** strict 모드
- **Tailwind CSS** CSS 변수 기반 테마
- **Framer Motion** 애니메이션
- **shadcn/ui** 컴포넌트 (Radix UI 기반)

### 디렉토리 구조
```
app/                    # Next.js App Router 페이지
  actions/              # Server Actions (예: contact-actions.ts)
  [page-name]/page.tsx  # 라우트 페이지
  layout.tsx            # 루트 레이아웃 (ThemeProvider 포함)
  globals.css           # 전역 스타일 및 CSS 변수

components/
  ui/                   # shadcn/ui 컴포넌트 (40개 이상)
  navigation.tsx        # 메인 네비게이션 (모바일 메뉴 포함)
  estimate-form.tsx     # 다단계 견적 계산기
  theme-provider.tsx    # 다크/라이트 테마 래퍼

lib/
  utils.ts              # cn() 클래스 병합 유틸리티
  storage.ts            # 견적 히스토리용 localStorage 헬퍼

types/
  estimate.ts           # 견적 관련 TypeScript 인터페이스

hooks/
  use-mobile.tsx        # 모바일 감지 훅
  use-toast.ts          # 토스트 알림 훅
```

### 주요 패턴

**경로 별칭**: `@/` 접두사 사용 (tsconfig.json에 설정됨)
```typescript
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
```

**클라이언트 컴포넌트**: 훅/애니메이션 사용 시 `"use client"` 지시문 필요

**Server Actions**: `app/actions/`에 `"use server"` 지시문으로 백엔드 로직 작성

**스타일링**: Tailwind 클래스를 `cn()` 유틸리티로 결합; 테마는 CSS 변수 사용 (`hsl(var(--primary))`)

### UI 컴포넌트 시스템

shadcn/ui와 Radix 프리미티브 사용. `components/ui/`의 컴포넌트는 shadcn 패턴을 따름. 새 컴포넌트 추가:
```bash
npx shadcn@latest add [컴포넌트명]
```

### 페이지 구조

각 페이지는 일관된 패턴을 따름:
- 상단 Navigation 컴포넌트
- Framer Motion 애니메이션 섹션
- 그라데이션 배경 효과
- 회사 정보가 포함된 Footer

주요 페이지: 홈(`/`), 서비스, 문의, 견적, 기술 스택, 정책자금, 작업 방식, 우리의 강점

## v0.dev 연동

이 저장소는 v0.dev 배포와 동기화됨. 변경사항은 Vercel에 자동 배포. 프로젝트 편집: https://v0.dev/chat/projects/WtXH87gxCo4
