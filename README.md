# 노무닷컴 (nomudotcom)

노무 분야에 특화된 소프트웨어 개발사 **노무닷컴**의 회사 웹사이트입니다.
인사관리 플랫폼, 근태·급여 시스템, 전자근로계약, 취업규칙 관리, 노동법 AI 솔루션을 소개하고,
AI 견적 상담과 문의를 받습니다.

- 운영사: (주)청사에이아이
- 관련 서비스: [노무톡 — AI 노동법 자동상담](https://nomutalk.web.app)

## 기술 스택

- Next.js 14 (App Router) / React 19 / TypeScript
- Tailwind CSS + shadcn/ui (Radix UI)
- Framer Motion
- Google Gemini (`/api/ai/*` — AI 견적 상담)
- 데이터: Firestore (Admin SDK, 서버 전용) — 문의·견적 상담 저장
- 배포: Firebase App Hosting (`nomudotcom-795d0`) — `docs/DEPLOY.md` 참고

## 개발

```bash
cp .env.example .env.local   # GEMINI_API_KEY 등 입력
npm install
npm run dev
```

`/estimate` 의 AI 견적 상담은 `GEMINI_API_KEY` 가 있어야 동작합니다.

## 배포

Firebase App Hosting (프로젝트 `nomudotcom-795d0`, 리소스 `nomudotcom`, 리전 `asia-east1`).
GitHub 푸시와 배포는 별도입니다. CLI 소스 배포를 사용합니다.

```bash
npm run deploy   # 계정·프로젝트 점검 후 배포
```

> ⚠️ 이 저장소는 노무닷컴 전용 Google 계정의 프로젝트 `nomudotcom-795d0` 하나만 사용합니다.
> 다른 프로젝트(노무톡 등)와 섞이지 않도록 `npm run verify:project` 점검이 배포 전에 돌아갑니다.

최초 설정(Firestore 생성, Gemini 키 등록, 백엔드 연결)은
[`docs/DEPLOY.md`](docs/DEPLOY.md) 를 보세요.

> ⚠️ 정적 export(`output: 'export'`)로 되돌리면 `app/api/*` 와 Server Actions 가
> 빌드 산출물에서 빠져 AI 견적 상담과 문의 저장이 동시에 동작하지 않습니다.
