# 노무닷컴 비용 분석 — 2026-09-13

> 이 보고서는 신규 App Hosting 배포 **전** 상태를 기록합니다. 이후 사용자의 명시적 승인으로 App Hosting `nomudotcom`(asia-east1), Firestore 및 Secret Manager를 생성했습니다. 아래의 API 비활성·리소스 없음 관측을 배포 이후 상태로 해석하지 마세요. 이후 사용료는 새 리소스를 포함해 별도로 확인해야 합니다.

사용자 제보: 매달 약 13만원, 표시 항목은 “구글 클라우드와 API 비용”. 청구월·청구서 원본·서비스별 금액은 아직 제공되지 않았다.

## 현재 결론

**이번에 확인한 노무닷컴 리소스만으로 월 13만원의 원인을 설명할 수 없다. 특히 상시 App Hosting 서버 비용이라고 단정할 근거가 없다.** 실제 확인된 배포는 약 1.28MB의 일반 Firebase Hosting이며, App Hosting 구동에 필요한 주요 API는 현재 비활성 상태다. 로컬 문서의 목표 구성과 운영 상태를 구분해야 한다.

청구서가 없으므로 노무닷컴 비용이 0원이라는 결론도 내리지 않았다. 다른 청구 기간의 사용량, 연결 결제 계정의 합산 금액, 키가 속한 프로젝트의 API 사용료, 외주 업체의 월 정액 청구 여부는 각각 명세로 확인해야 한다. 다른 프로젝트나 계정의 리소스는 조회하지 않았다.

## 실제 읽기 전용 확인 결과

모든 gcloud 호출에 `--account=sws12q@gmail.com --project=nomudotcom-795d0`을 명시했다. REST 조회도 이 계정의 토큰을 사용하고 할당량 프로젝트를 `nomudotcom-795d0`으로 지정했다. 토큰·API 키·인증 파일의 비밀값은 출력하거나 저장하지 않았다. API 활성화, 배포, 삭제, 전역 설정 변경은 하지 않았다.

| 확인 대상 | 관측 결과 | 해석과 한계 |
| --- | --- | --- |
| 프로젝트 접근 | 이름 NomuDotCom, ID `nomudotcom-795d0`, 번호 `97902798386`, ACTIVE | 지정 계정으로 프로젝트 접근 성공 |
| 결제 연결 | billingEnabled=true, 연결된 결제 계정 존재 | 결제 연결 자체가 월 정액 요금을 의미하지는 않음. 계정 ID는 이 공개 가능 문서에 생략 |
| 일반 Firebase Hosting | 기본 사이트 `nomudotcom-795d0` 존재 | App Hosting과 별개 제품 |
| Hosting 릴리스 | 최근 5개 조회에서 1개 반환, 배포 시각 `2026-03-11T02:59:51Z`, 74개 파일, 1,275,841바이트 | 실제 배포 메타데이터. 현재 로컬 코드가 이 배포에 반영됐다는 의미는 아님 |
| Hosting 저장량 | Monitoring 일별 최대값 1,275,841바이트(약 1.28MB) | 2026-06-01~2026-09-13 UTC 조회에서 반환된 표본 기준. 결측일은 별개 |
| Hosting 전송량 | 같은 기간 `network/sent_bytes_count`, `network/monthly_sent` 시계열 반환 없음 | 데이터 없음은 사용량 0이나 청구 0의 증거가 아님 |
| Cloud Run | 조회 실패 사유 `SERVICE_DISABLED` | 현재 Admin API 비활성. 운영 인스턴스 설정·사용량을 확인하지 못함 |
| Artifact Registry | 조회 실패 사유 `SERVICE_DISABLED` | 현재 API 비활성. 이미지 누적 과금으로 단정 불가 |
| Firestore | 조회 실패 사유 `SERVICE_DISABLED` | 현재 API 비활성. 로컬 코드에는 문의·상담 저장 기능이 존재 |
| App Hosting·Cloud Build·Secret Manager | 활성 API 목록에 없음 | 목표 구성과 현재 운영 상태가 일치하는지 확인 필요 |
| Gemini Generative Language·Vertex AI | 활성 API 목록에 없음 | 키의 발급 프로젝트는 미확인. 과거 청구나 다른 프로젝트 키 사용 여부는 이 결과만으로 알 수 없음 |
| App Engine | API는 활성이나 애플리케이션 없음 | 현재 남아 있는 App Engine 서버를 원인으로 볼 근거 없음 |
| Cloud Storage | 버킷 목록 비어 있음 | 일반 Hosting 저장 공간은 Cloud Storage 버킷과 구분 |
| BigQuery | 이 프로젝트의 접근 가능한 데이터셋 목록 비어 있음 | 이 프로젝트 안의 기존 Billing export로 비용을 조회할 수 없었음. 다른 프로젝트의 export는 탐색하지 않음 |

Cloud Console 결제 화면도 시도했지만 인앱 브라우저가 지정 계정 대신 기존 다른 로그인으로 열려 프로젝트 권한 없음 화면이 표시됐다. 그 계정으로 계속 조회하거나 권한을 요청하지 않았다. CLI 접근 성공과 브라우저 로그인 상태는 별개다.

## 13만원의 출처를 확인할 순서

1. **청구 주체와 월:** Google 직접 청구인지, 개발업체 청구서의 “클라우드/API” 묶음 항목인지 확인한다. 카드 결제일과 서비스 사용월이 같다는 가정은 하지 않는다.
2. **프로젝트 귀속:** Cloud Billing 보고서에서 프로젝트를 반드시 `nomudotcom-795d0` 하나로 필터링한다. 결제 계정 전체 합계를 이 사이트 비용으로 보지 않는다.
3. **서비스와 SKU:** 같은 청구월의 Service → SKU 금액, 사용량·단위, 할인/크레딧, 세금, 최종 합계를 확인한다.
4. **Gemini 귀속:** Google AI Studio에서 키 문자열을 열거나 복사하지 않고 프로젝트명/ID, 요금제, 모델별 사용량과 비용을 확인한다. 이 저장소의 키가 어느 프로젝트 것인지 현재 미확인이다.
5. **차액:** 프로젝트 비용과 청구 금액이 다르면 API 별도 청구, 세금/조정, 업체 유지관리비 등이 포함됐는지 명세와 계약으로 확인한다. 그중 하나가 실제 원인이라고 미리 단정하지 않는다.

[노무닷컴 연결 결제 화면](https://console.cloud.google.com/billing/linkedaccount?project=nomudotcom-795d0&authuser=sws12q%40gmail.com)을 열고, 오른쪽 위 로그인 계정이 **sws12q@gmail.com**인지 직접 확인한 뒤 연결된 결제 계정의 보고서/비용 표로 이동한다. 이 링크의 project 파라미터가 모든 보고서의 필터를 자동 보장하지는 않는다. 보고서에서도 프로젝트 필터를 다시 확인해야 한다.

필요한 자료는 **청구월 + 노무닷컴으로 필터한 Service/SKU 비용 표(CSV 또는 화면) + 청구 주체**다. 카드번호·주소·API 키는 필요 없다. Google의 비용 보고서는 프로젝트/서비스/SKU별 그룹과 CSV 다운로드를 지원한다. [공식 Billing 보고서 안내](https://docs.cloud.google.com/billing/docs/how-to/reports), [청구월별 비용 표 안내](https://docs.cloud.google.com/billing/docs/how-to/cost-table)

## 비용 규모에 대한 판단

일반 Firebase Hosting은 저장량과 전송량 기준으로 과금된다. 현재 관측한 약 1.28MB 저장량은 기본 무료 저장량 10GB보다 훨씬 작다. 따라서 **관측한 저장 공간만으로 월 13만원을 설명하기 어렵다.** 전송량은 청구서에서 별도 확인해야 한다. [Firebase Hosting 사용량·요금 안내](https://firebase.google.com/docs/hosting/usage-quotas-pricing), [Firebase 가격표](https://firebase.google.com/pricing)

App Hosting은 Cloud Run, 빌드, 이미지 저장소, Secret Manager 및 전송량 등에 따라 비용이 발생한다. 월 13만원 고정 상품으로 볼 수 없다. 무료 사용량은 일부 제품에서 결제 계정 기준으로 합산되므로 단일 사이트 예상치와 청구 계정 총액을 구분해야 한다. [App Hosting 공식 비용 안내](https://firebase.google.com/docs/app-hosting/costs)

Gemini 표준 API 키는 연결 프로젝트의 과금·할당량을 식별한다. 코드가 노무닷컴 폴더에 있더라도 키의 프로젝트가 다르면 API 비용 귀속도 별도로 확인해야 한다. 현재 키의 소유 프로젝트를 검증하지 않았으므로 노무닷컴 전용 키라고도, 타 프로젝트 키라고도 결론내리지 않았다. 실제 금액 계산에는 청구월의 모델·입출력 토큰·캐시 등 사용량과 당시 요금이 필요하다. [Gemini API 키 안내](https://ai.google.dev/gemini-api/docs/api-key), [Gemini 가격표](https://ai.google.dev/gemini-api/docs/pricing)

## 로컬 코드에서 확인한 향후 비용 관리 항목

아래는 배포되었을 때 비용을 키울 수 있는 구조이며, 이번 13만원의 발생 원인으로 입증된 사항은 아니다.

- `apphosting.yaml`: CPU 1, 메모리 512MiB, minInstances 0, maxInstances 2, concurrency 80. 현재 운영 적용 여부는 미확인이다. 인스턴스 수 상한은 API 사용료·전송료까지 포함하는 월 예산 상한이 아니다.
- `app/api/ai/guided-chat/route.ts`: 첫 인사 이후 일반 상담 요청에서 단계 분석과 답변 생성으로 Gemini를 보통 2회 호출한다. 화면에서 메시지 1회가 모델 호출 1회라는 가정은 맞지 않는다.
- `app/api/ai/chat/route.ts` 및 guided-chat: 전달받은 대화 이력을 매번 모델에 전송한다. 입력 길이·대화 횟수 상한이 없으면 대화가 길수록 입력량이 늘 수 있다.
- 검토한 AI 라우트와 저장소 검색에서 요청 빈도 제한, App Check/봇 검증을 확인하지 못했다. 반복 호출에 대한 제한과 입력 검증을 배포 전 보완하는 것이 좋다. 실제 남용이 발생했다는 증거는 없다.
- 출력 토큰 상한(512/1024/2048)은 이미 있으나 월 전체 호출량을 제한하지는 않는다.
- `lib/leads.ts`: 상담 저장마다 문서 읽기와 쓰기를 수행한다. 상담량과 함께 Firestore 사용량이 증가할 수 있지만, 현재 이 프로젝트의 Firestore 운영은 확인하지 못했다.
- 모델 식별자는 `gemini-2.0-flash-exp`다. 이름의 `exp`만으로 무료라고 판단하지 말고 배포 때 지원 상태와 실제 선택된 모델의 요금제를 확인해야 한다.

비용 표가 확보되면 큰 SKU부터 조치한다. 전송량이 크면 캐시·이미지·봇 트래픽, Gemini가 크면 입력 이력·호출 횟수·접근 제한, Cloud Run이 크면 실제 리비전의 최소 인스턴스·할당 자원·응답 시간을 점검한다. 예산 알림 및 제품별 지원되는 비용 제한은 금액과 서비스 중단 영향을 정한 뒤 설정한다. 이번 분석에서는 클라우드 설정이나 과금 상태를 변경하지 않았다.
