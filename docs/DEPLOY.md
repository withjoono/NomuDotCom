# 노무닷컴 배포

- Google 계정: `sws12q@gmail.com`
- 프로젝트 이름: `NomuDotCom`
- 프로젝트: `nomudotcom-795d0` (97902798386)
- App Hosting 리소스: `nomudotcom`, `asia-east1` (대만)
- 공개 주소: https://nomudotcom--nomudotcom-795d0.asia-east1.hosted.app
- Firestore: `(default)`, `asia-east1`
- 별도 백엔드 서버 없음. Next.js 페이지·API·Server Actions를 App Hosting에서 함께 실행.

## 계정 분리

전역 기본 계정과 프로젝트를 바꾸지 않습니다. 모든 명령에 위 계정과 프로젝트를 명시합니다.

`cloud-project.lock.json`에 계정·프로젝트 이름·ID·번호·호스팅 리전을 영구 저장합니다.
배포 명령은 `verify:project` 후 `verify:cloud`를 실행하며, 전용 계정으로 읽은 실제
프로젝트 이름·ID·번호·활성 상태가 다르거나 접근이 실패하면 배포를 중단합니다.
`gcloud` CLI와 전용 계정 로그인이 필요합니다. 실패 시 다른 앱의 계정으로 대체하지 않습니다.
이 검증은 Gemini API 키의 발급 프로젝트를 검사하지 않습니다.

```powershell
gcloud projects describe nomudotcom-795d0 --account=sws12q@gmail.com --project=nomudotcom-795d0
firebase apphosting:backends:get nomudotcom --account sws12q@gmail.com --project nomudotcom-795d0
```

## 배포

Node.js 22와 npm을 사용합니다. 패키지 설치 기준은 `package-lock.json`입니다.
GitHub에 푸시하는 것만으로 자동 배포되지는 않습니다. 현재 CLI 소스 배포 방식입니다.

```powershell
npm ci
npm run verify:project
npm run build
npm run deploy
npm run deploy:rules
```

`firebase-tools` CLI가 필요합니다. `verify:project`는 로컬 구성만 확인합니다. CLI 인증이나
Gemini 키의 소유 프로젝트까지 확인한 것으로 해석하지 마세요.

## 비밀값과 운영

- `GEMINI_API_KEY`: 이 프로젝트 Secret Manager에 저장. `apphosting.yaml`에서 참조.
- App Hosting 실행 계정에 해당 비밀값 접근과 Firestore 저장 권한을 연결.
- `GEMINI_MODEL`: `apphosting.yaml`에서 운영 모델 지정.
- `.env.local`과 인증 파일은 Git 및 배포 소스에서 제외. 키 값 출력·커밋 금지.
- 인스턴스 최소 0, 최대 2. 빌드·전송량·API·저장 사용량에 따라 비용이 발생하며 월 총액 상한은 아님.
- 서버 API를 유지하기 위해 `output: 'export'`를 사용하지 않음.
- 현재 빌드 설정은 타입 검사와 lint를 생략. 별도 타입 검사에 남아 있는 기존 견적 위저드 오류는 `docs/SITE_IMPROVEMENTS.md` 참고.

기존 비용 분석 보고서는 2026-09-13 신규 App Hosting 배포 전 리소스를 기준으로 작성되었습니다.
배포 이후에는 새 App Hosting·Firestore·Secret Manager·Gemini 사용량을 함께 확인해야 합니다.
