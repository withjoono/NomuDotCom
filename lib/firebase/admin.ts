import "server-only"

import { cert, getApp, getApps, initializeApp, type App } from "firebase-admin/app"
import { FieldValue, getFirestore, type Firestore } from "firebase-admin/firestore"

/**
 * 서버 전용 Firebase Admin 초기화.
 *
 * ⚠️ 계정 격리 규칙
 * 이 저장소는 노무닷컴 전용 Google 계정의 프로젝트 하나(`nomudotcom-795d0`)만 사용합니다.
 * 다른 프로젝트(노무톡 등)와 절대 섞이면 안 되므로, 주변 환경에서 프로젝트를 "주워오지"
 * 않습니다. GOOGLE_CLOUD_PROJECT / GCLOUD_PROJECT 같은 환경변수는 로컬 gcloud 설정이나
 * 다른 계정의 런타임 값이 들어올 수 있어 의도적으로 무시합니다.
 *
 * 해석한 프로젝트 ID가 아래 값과 다르면 초기화를 거부합니다. 잘못된 프로젝트에 문의·견적
 * 데이터를 쓰느니 저장에 실패하는 편이 낫습니다(호출부가 실패를 사용자에게 알립니다).
 */
export const EXPECTED_PROJECT_ID = "nomudotcom-795d0"

let cachedDb: Firestore | null = null
let initFailed = false

function resolveProjectId(): string {
  // 명시적으로 지정된 값만 인정합니다. 없으면 기대 프로젝트로 고정.
  return process.env.FIREBASE_PROJECT_ID?.trim() || EXPECTED_PROJECT_ID
}

function initAdminApp(): App | null {
  if (initFailed) return null
  if (getApps().length > 0) return getApp()

  const projectId = resolveProjectId()

  if (projectId !== EXPECTED_PROJECT_ID) {
    console.error(
      `[firebase-admin] 프로젝트 불일치로 초기화를 중단합니다. ` +
        `기대값=${EXPECTED_PROJECT_ID}, 실제=${projectId}. ` +
        `다른 Google 계정/프로젝트에 데이터가 기록되는 것을 막기 위한 안전장치입니다.`,
    )
    initFailed = true
    return null
  }

  const rawServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY

  try {
    if (rawServiceAccount) {
      const serviceAccount = JSON.parse(rawServiceAccount) as { project_id?: string }

      if (serviceAccount.project_id && serviceAccount.project_id !== EXPECTED_PROJECT_ID) {
        console.error(
          `[firebase-admin] 서비스 계정이 다른 프로젝트(${serviceAccount.project_id})의 것입니다. ` +
            `초기화를 중단합니다.`,
        )
        initFailed = true
        return null
      }

      return initializeApp({ credential: cert(serviceAccount as never), projectId })
    }

    // ADC 사용 — App Hosting/Cloud Run 은 같은 프로젝트의 서비스 계정으로 자동 인증됩니다.
    return initializeApp({ projectId })
  } catch (error) {
    console.error("[firebase-admin] 초기화 실패:", error)
    initFailed = true
    return null
  }
}

/** Firestore 인스턴스. 자격증명이 없거나 프로젝트가 다르면 null 을 반환합니다. */
export function getAdminDb(): Firestore | null {
  if (cachedDb) return cachedDb

  const app = initAdminApp()
  if (!app) return null

  try {
    cachedDb = getFirestore(app)
    return cachedDb
  } catch (error) {
    console.error("[firebase-admin] Firestore 연결 실패:", error)
    initFailed = true
    return null
  }
}

export { FieldValue }
