# CLAUDE.md

이 파일은 Claude Code (claude.ai/code)가 이 저장소에서 작업할 때 참고하는 가이드입니다.

## 프로젝트 개요

노무닷컴 — 노무 분야 전문 소프트웨어 개발사 (주)청사에이아이의 회사 웹사이트.
Next.js 14 App Router, React 19, TypeScript로 구축. 기업 인사관리 시스템, 근태·급여 플랫폼,
전자근로계약, 취업규칙 관리, 노동법 AI 솔루션 개발 서비스를 소개합니다.

**컨셉 원칙**: 이 사이트는 "노무·노동법 도메인 전문 개발사"로 읽혀야 합니다.
일반 SI/외주 개발사처럼 보이는 범용 문구를 늘리지 말고, 모든 서비스 설명은
노무 업무(인사·근태·급여·4대보험·근로계약·취업규칙·노동법)에 붙여서 씁니다.

## 개발 명령어

```bash
npm run dev     # 개발 서버
npm run build   # 프로덕션 빌드
npm run start   # 프로덕션 서버 (PORT 환경변수 사용)
npm run lint
```

## 아키텍처

### 기술 스택
- **Next.js 14** App Router (React 19)
- **TypeScript** (현재 `next.config.mjs` 에서 빌드 시 타입 오류 무시 설정)
- **Tailwind CSS** CSS 변수 기반 테마
- **Framer Motion** 애니메이션
- **shadcn/ui** 컴포넌트 (Radix UI 기반)
- **@google/genai** (Gemini) — AI 견적 상담
- **firebase-admin** — 서버 전용 Firestore 접근 (문의·견적 저장)

### 디렉토리 구조
```
app/
  layout.tsx            # 루트 레이아웃 (metadata, JSON-LD, ThemeProvider)
  sitemap.ts robots.ts  # SEO 자동 생성
  page.tsx              # 홈
  [route]/page.tsx      # 각 페이지 (서버 컴포넌트는 metadata 직접 export)
  [route]/layout.tsx    # 클라이언트 페이지(contact/case-studies/estimate)의 metadata
  api/ai/*              # Gemini 기반 견적 상담 API (Node 런타임 필요)
  actions/              # Server Actions

components/
  navigation.tsx        # 공용 네비게이션 — 모든 페이지가 이걸 씁니다 (인라인 복제 금지)
  estimate/             # AI 견적 위저드/챗
  ui/                   # shadcn/ui

lib/
  site.ts               # SITE_URL, 회사 정보, sitemap 라우트 목록 (단일 출처)
  leads.ts              # 문의/견적 Firestore 저장 (server-only)
  blog.ts               # content/blog/*.md 파싱 (gray-matter + remark)
  tco.ts                # TCO 비교 계산 로직과 기본 가정값
  firebase/admin.ts     # Admin SDK 초기화 (ADC 사용, 키 파일 불필요)
  ai/ estimate/ firebase/

content/blog/*.md       # 블로그 글. frontmatter: title/description/category/
                        # publishedAt/updatedAt/asOf/keywords
```

### 주의사항

- **네비게이션은 `components/navigation.tsx` 하나만 사용합니다.** 예전에 홈에 인라인 복제본이
  있어 링크와 라벨이 어긋났습니다. 메뉴를 바꿀 때는 `NAV_ITEMS` 만 수정하세요.
- **회사 정보·도메인은 `lib/site.ts` 에서 가져옵니다.** 주소·전화·사업자번호를 페이지에
  하드코딩하지 마세요.
- **`output: 'export'` 를 다시 켜지 마세요.** `app/api/*` 와 Server Actions 가 빌드
  산출물에서 빠져 AI 견적 상담이 404 가 됩니다.
- 로고는 `public/nomu-logo.svg`, 파비콘은 `app/icon.png` 입니다. 다른 회사(거북에듀텍) 로고를
  재사용하지 마세요.
- 신규 페이지를 만들면 `lib/site.ts` 의 `ROUTES` 에 추가해야 sitemap 에 들어갑니다.
- **Firestore 는 서버에서만 씁니다.** `lib/leads.ts` / `lib/firebase/admin.ts` 는 `server-only`
  로 표시되어 있고, `firestore.rules` 는 클라이언트 접근을 전부 막습니다. 브라우저에서
  Firestore 를 직접 읽고 쓰는 코드를 추가하지 마세요.
- **문의 폼이 실패하면 성공했다고 표시하지 않습니다.** 저장 실패 시 전화·이메일 안내를
  띄우도록 되어 있습니다. 이 동작을 "성공 시뮬레이션"으로 되돌리지 마세요.
- **블로그 글은 `content/blog/` 에 마크다운으로 추가합니다.** 파일명이 곧 slug 이고, 목록과
  sitemap 에 자동 반영됩니다. 법령·요율을 다루는 글은 frontmatter 에 `asOf` 를 넣어 기준
  시점 안내 배너가 뜨게 하세요.
- **TCO 계산기의 숫자는 전부 "가정"입니다.** `lib/tco.ts` 의 기본값은 실제 견적이 아니며,
  화면에서 사용자가 수정할 수 있어야 합니다. 확정 금액처럼 보이게 바꾸지 마세요.
- **`/services-page` 는 `/pricing` 으로 영구 리다이렉트됩니다.** 예전 v0 경로이므로 새 링크는
  `/pricing` 을 쓰세요.

### 스타일

마케팅 화면은 `components/marketing.tsx`와 `app/globals.css`의 `studio-*` 디자인 체계를 사용합니다.
밝은 배경(#f8f9fb), 네이비(#152238), 딥 블루(#2955d9), 얇은 구분선과 넓은 여백을 기본으로 합니다.
홈 첫 화면과 상담 영역에만 짙은 네이비를 사용합니다. 반복 글로우·부유 애니메이션은 추가하지 않습니다.
업무 화면 예시는 실제 제품이나 실적처럼 표현하지 않고 가상 데이터임을 표시합니다.

## 배포

### ⚠️ 계정 격리 (최우선 규칙)

이 저장소는 **노무닷컴 전용 Google 계정의 프로젝트 `nomudotcom-795d0` 하나만** 사용합니다.
운영 계정은 `sws12q@gmail.com`, 프로젝트 이름은 `NomuDotCom`, 번호는 `97902798386`입니다.
영구 기준은 `cloud-project.lock.json`과 `AGENTS.md`입니다. 배포 전 로컬·클라우드 검증을 우회하거나 다른 앱의 계정으로 대체하지 마세요.
노무톡(`nomutalk-889bd`) 등 다른 프로젝트와 계정이 다르며 섞이면 안 됩니다.

- 설정 파일·환경변수·문서에 다른 프로젝트 ID 나 `appspot.com` 주소를 넣지 마세요.
- `lib/firebase/admin.ts` 는 프로젝트가 다르면 초기화를 거부합니다. 이 가드를 완화하지 마세요.
- `GOOGLE_CLOUD_PROJECT` / `GCLOUD_PROJECT` 로 프로젝트를 결정하지 않습니다 (의도적).
- 배포는 반드시 `npm run deploy` 를 사용합니다 (`scripts/verify-project.mjs` 점검 포함).
- 노무톡은 **외부 링크(`https://nomutalk.web.app`)로만** 연결합니다. 데이터·자격증명·API 를
  공유하지 않습니다.

프로젝트 `nomudotcom-795d0` (프로젝트 번호 97902798386).
설정은 `apphosting.yaml`, 비밀값은 Secret Manager. `docs/DEPLOY.md` 참고.

저장되는 데이터: `inquiries`(문의 폼), `estimateLeads`(AI 견적 상담 진행 상황).
