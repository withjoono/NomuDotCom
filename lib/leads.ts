import "server-only"

import { FieldValue, getAdminDb } from "@/lib/firebase/admin"
import type { EstimateResult, ExtractedData } from "@/stores/estimate-conversation-store"

export type InquiryInput = {
  name: string
  email: string
  phone?: string
  message: string
  source?: string
}

export type SaveResult = { ok: true; id: string | null } | { ok: false; reason: string }

/** 문의 폼 저장 — Firestore `inquiries` 컬렉션 */
export async function saveInquiry(input: InquiryInput): Promise<SaveResult> {
  const db = getAdminDb()
  if (!db) {
    // 자격증명이 없으면 최소한 로그로는 남깁니다 (App Hosting 로그에서 확인 가능)
    console.warn("[leads] Firestore 미연결 — 문의 내용을 로그로만 남깁니다:", {
      name: input.name,
      email: input.email,
      phone: input.phone,
    })
    return { ok: false, reason: "firestore-unavailable" }
  }

  try {
    const doc = await db.collection("inquiries").add({
      name: input.name,
      email: input.email,
      phone: input.phone ?? "",
      message: input.message,
      source: input.source ?? "contact-form",
      status: "new",
      createdAt: FieldValue.serverTimestamp(),
    })
    return { ok: true, id: doc.id }
  } catch (error) {
    console.error("[leads] 문의 저장 실패:", error)
    return { ok: false, reason: "write-failed" }
  }
}

export type EstimateLeadInput = {
  sessionId: string
  phase: string
  extractedData: ExtractedData
  estimate: EstimateResult | null
  messageCount: number
  lastUserMessage: string
}

/**
 * AI 견적 상담 진행 상황 저장 — Firestore `estimateLeads` 컬렉션.
 * 세션 ID 로 upsert 하므로 대화가 진행될수록 같은 문서가 갱신됩니다.
 * 상담 도중 이탈해도 어디까지 파악됐는지 남습니다.
 */
export async function saveEstimateLead(input: EstimateLeadInput): Promise<SaveResult> {
  const db = getAdminDb()
  if (!db) return { ok: false, reason: "firestore-unavailable" }

  const { sessionId, phase, extractedData, estimate, messageCount, lastUserMessage } = input
  if (!sessionId) return { ok: false, reason: "no-session" }

  try {
    const ref = db.collection("estimateLeads").doc(sessionId)
    const existing = await ref.get()
    await ref.set(
      {
        ...(existing.exists ? {} : { createdAt: FieldValue.serverTimestamp() }),
        sessionId,
        phase,
        projectType: extractedData?.projectType ?? null,
        projectDescription: extractedData?.projectDescription ?? null,
        features: extractedData?.features ?? [],
        designTier: extractedData?.designTier ?? null,
        urgency: extractedData?.urgency ?? null,
        clientInfo: extractedData?.clientInfo ?? null,
        totalPrice: estimate?.totalPrice ?? null,
        totalPriceWithVat: estimate?.totalPriceWithVat ?? null,
        estimatedDays: estimate?.estimatedDays ?? null,
        messageCount,
        lastUserMessage: lastUserMessage.slice(0, 2000),
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    )
    return { ok: true, id: sessionId }
  } catch (error) {
    console.error("[leads] 견적 상담 저장 실패:", error)
    return { ok: false, reason: "write-failed" }
  }
}
