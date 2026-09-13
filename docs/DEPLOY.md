# 배포 가이드 (Firebase App Hosting)

## ⚠️ 계정 격리 규칙 — 가장 먼저 읽을 것

**노무닷컴은 전용 Google 계정의 프로젝트 `nomudotcom-795d0` 하나만 사용합니다.**
노무톡을 비롯한 다른 프로젝트와 계정이 다르며, 절대 섞이면 안 됩니다.

배포 전 반드시 아래를 실행하세요. 다른 프로젝트가 활성화돼 있으면 배포가 중단됩니다.

```bash
npm run verify:project
```

터미널에서 계정을 전환할 때:

```bash
gcloud config set account <노무닷컴-전용-계정>
gcloud config set project nomudotcom-795d0
firebase login              # 다른 계정으로 로그인돼 있으면 다시 로그인
firebase use nomudotcom-795d0
```

코드 쪽 안전장치도 걸려 있습니다.

- `lib/firebase/admin.ts` 는 프로젝트 ID 가 `nomudotcom-795d0` 이 아니면 **초기화를 거부**합니다.
  `GOOGLE_CLOUD_PROJECT` 같은 주변 환경변수를 주워오지 않습니다.
- 서비스 계정 JSON 의 `project_id` 가 다르면 역시 거부합니다.
- `npm run deploy` / `npm run deploy:rules` 는 점검을 통과해야만 실행됩니다.

**Gemini API 키도 노무닷컴 계정에서 발급한 것을 쓰세요.** 다른 계정에서 만든 키를 넣으면
과금과 할당량이 그쪽 계정에 붙습니다.

## 구성 요약

| 항목 | 값 |
| --- | --- |
| Firebase / GCP 프로젝트 | `nomudotcom-795d0` (프로젝트 번호 `97902798386`) |
| 호스팅 | **Firebase App Hosting** (Next.js SSR + API 라우트 지원) |
| 데이터 | Firestore — `inquiries`, `estimateLeads` 컬렉션 |
| AI | Google Gemini (`GEMINI_API_KEY`, Secret Manager 보관) |
| 설정 파일 | `apphosting.yaml`, `firebase.json`, `firestore.rules`, `.firebaserc` |

## 왜 일반 Firebase Hosting 이 아닌가

Firebase Hosting 은 정적 파일만 서빙합니다. 이전에 `next.config.mjs` 에 `output: 'export'` 가
걸려 있어 `app/api/**` 라우트와 Server Actions 가 빌드 산출물에서 통째로 빠졌고, 그래서
`/estimate` 의 AI 견적 챗이 호출하는 `POST /api/ai/guided-chat` 이 항상 404 였습니다.

**Firebase App Hosting** 은 이름은 비슷하지만 다른 제품으로, Next.js 를 Cloud Run 위에서
구동하므로 API 라우트와 Server Actions 가 그대로 동작합니다. 같은 프로젝트 안의 Firestore 에
자격증명 설정 없이 접근할 수 있는 것도 장점입니다.

> ⚠️ `output: 'export'` 를 다시 켜지 마세요. 견적 상담과 문의 저장이 동시에 죽습니다.

## 최초 1회 설정

```bash
npm install -g firebase-tools
firebase login
firebase use nomudotcom-795d0
```

### 1) Firestore 생성

Firebase 콘솔 → Firestore Database → 데이터베이스 만들기 → **프로덕션 모드**,
리전은 `asia-northeast3`(서울) 권장.

그다음 규칙을 배포합니다. 이 사이트는 Firestore 를 서버(Admin SDK)에서만 쓰므로
클라이언트 접근은 전부 차단해 둡니다.

```bash
firebase deploy --only firestore:rules
```

### 2) Gemini 키를 Secret Manager 에 저장

```bash
firebase apphosting:secrets:set GEMINI_API_KEY
# 프롬프트에 키 붙여넣기. App Hosting 백엔드에 접근 권한도 자동으로 물어봅니다.
```

### 3) App Hosting 백엔드 만들기

Firebase 콘솔 → App Hosting → 백엔드 만들기 → GitHub 저장소 연결 →
루트 디렉터리 `/`, 라이브 브랜치 `main`.

이후 `main` 에 푸시하면 자동으로 빌드·배포됩니다. 수동 배포는:

```bash
firebase deploy --only apphosting
```

## 환경 변수

`apphosting.yaml` 에서 관리합니다.

| 이름 | 출처 | 용도 |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | apphosting.yaml (평문) | sitemap / robots / canonical / JSON-LD 기준 주소 |
| `FIREBASE_PROJECT_ID` | apphosting.yaml (평문) | Firestore 프로젝트 지정 |
| `GEMINI_API_KEY` | Secret Manager | AI 견적 상담 |

커스텀 도메인을 붙인 뒤에는 `NEXT_PUBLIC_SITE_URL` 을 그 도메인으로 바꾸고 다시 배포해야
sitemap 과 canonical 이 올바른 주소를 가리킵니다.

## 로컬 개발

```bash
cp .env.example .env.local     # GEMINI_API_KEY 입력
gcloud auth application-default login   # Firestore 쓰기 테스트용 (선택)
npm install
npm run dev
```

`gcloud` 인증 없이도 사이트는 뜹니다. 다만 문의 폼 제출은 실패 메시지를 띄웁니다 —
저장이 안 됐는데 성공했다고 말하지 않도록 일부러 그렇게 만들었습니다.

## 저장되는 데이터

| 컬렉션 | 쓰는 곳 | 내용 |
| --- | --- | --- |
| `inquiries` | `app/actions/contact-actions.ts` | 문의 폼 (이름·이메일·연락처·내용·status) |
| `estimateLeads` | `app/api/ai/guided-chat/route.ts` | AI 견적 상담 진행 상황. 세션 ID 로 upsert 되어 도중 이탈해도 어디까지 파악됐는지 남습니다 |

Firebase 콘솔 → Firestore 에서 바로 확인할 수 있습니다.

## 배포 명령

```bash
npm run deploy         # 점검 후 App Hosting 배포
npm run deploy:rules   # 점검 후 Firestore 규칙 배포
```
