# 노무닷컴 전용 클라우드 설정

- Google/Firebase 운영 계정: `sws12q@gmail.com`
- Google Cloud 프로젝트 이름: `NomuDotCom`
- Firebase / Google Cloud 프로젝트 ID: `nomudotcom-795d0`
- Google Cloud 프로젝트 번호: `97902798386`
- 영구 식별 정보는 `cloud-project.lock.json`에 보관한다. 다른 앱의 값으로 변경하지 않는다. 사용자 명시적 지시 없이 이 파일이나 배포 검증을 완화하지 않는다.
- 호스팅: Firebase App Hosting. 별도 백엔드 서버 없음. Next.js API 라우트와 Server Actions는 App Hosting에서 함께 실행한다.
- 다른 저장소의 Google Cloud 계정·프로젝트·인증 파일을 이 프로젝트에 재사용하지 않는다.
- Firebase 명령에는 항상 `--account sws12q@gmail.com --project nomudotcom-795d0`을 명시한다. 기본 로그인 계정이나 전역 프로젝트 설정에 의존하지 않는다.
- gcloud 리소스 명령에는 항상 `--account=sws12q@gmail.com --project=nomudotcom-795d0`을 명시한다. 전역 기본 계정/프로젝트를 바꾸지 않는다.
- 클라우드 변경 전 위 계정으로 프로젝트 접근이 가능한지 읽기 전용 명령으로 확인한다. 접근 실패 시 다른 계정으로 대체하지 않고 중단해 사용자에게 알린다.
- 배포는 `npm run deploy` 또는 `npm run deploy:rules`로 실행한다. 두 명령은 로컬 설정과 실제 프로젝트 이름·ID·번호·활성 상태를 검증한 뒤 진행한다. 검증 실패 시 우회하거나 다른 계정으로 재시도하지 않는다.
- 로컬 ADC는 CLI 로그인과 별개다. 다른 프로젝트의 ADC나 서비스 계정 키를 복사하지 않는다. App Hosting에서는 해당 프로젝트의 관리형 런타임 인증을 사용한다.
- 환경 변수·서비스 계정 JSON의 프로젝트가 위 ID와 다르면 클라우드 작업을 중단하고 수정한다. 비밀값은 출력하거나 커밋하지 않는다.
- 배포/인증 상세는 `docs/DEPLOY.md`를 따른다. App Hosting의 “백엔드”는 호스팅 리소스 이름이며 별도 서버를 뜻하지 않는다.
