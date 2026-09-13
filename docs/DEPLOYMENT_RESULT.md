# 배포 결과 — 2026-09-13

- 배포 계정: `sws12q@gmail.com`
- 프로젝트: `nomudotcom-795d0`
- App Hosting: `nomudotcom`, `asia-east1`
- URL: https://nomudotcom--nomudotcom-795d0.asia-east1.hosted.app
- Cloud Build: `e6c53eef-355f-46e9-baf6-a1d89c2d4813`
- 빌드·App Hosting 롤아웃 완료, Firestore 규칙 배포 완료.
- Firestore `(default)` 생성 및 실행 계정 접근 연결, 문의 실제 저장 검증 완료. 검증용 임시 문서 1건은 삭제.
- Secret Manager `GEMINI_API_KEY` 버전 1 등록 및 실행 계정 접근 연결. 키 값은 Git·소스 배포에서 제외.
- 기존 `nomudotcom-795d0.web.app`의 루트·하위 경로는 새 사이트로 301 이동. 상담 query 유지 확인.
- 주요 11개 페이지, robots.txt, sitemap.xml 모두 HTTP 200. 미존재 경로는 404.
- 페이지별 canonical·제목 확인. 사이트맵은 새 운영 주소 11개 URL 포함.

## 남은 사항

AI 테스트에서 Google이 HTTP 400 / `API_KEY_INVALID`를 반환했다. SSE 엔드포인트 자체는 HTTP 200을 반환하지만 스트림의 오류를 확인했으므로 정상 AI 응답으로 판정하지 않았다. 사용자에게 키 교체를 요청한 상태다. 기존 키의 소유 프로젝트 조회는 자동 승인 검토에서 차단돼 수행하지 않았으며, 사용자가 전용 키라고 확인한 값을 등록했다.

유효한 키로 Secret Manager 버전을 갱신한 뒤 App Hosting 롤아웃과 AI 실제 응답 검증이 필요하다. 전체 타입 검사에 남아 있는 기존 견적 위저드 오류는 `SITE_IMPROVEMENTS.md` 참고.

신규 리소스 생성 전의 비용 관측과 현재 배포 후 과금은 구분해야 한다. 최소 인스턴스 0·최대 2는 월 전체 비용의 상한이 아니다.
