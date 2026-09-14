"use server"

import { saveInquiry } from "@/lib/leads"

export type TcoLeadInput = {
  name: string
  email: string
  company?: string
  summary: string
}

export type LeadResult = { success: boolean; message?: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** TCO 계산 결과를 남기고 상담을 요청하는 폼 */
export async function submitTcoLead(input: TcoLeadInput): Promise<LeadResult> {
  const name = input.name?.trim() ?? ""
  const email = input.email?.trim() ?? ""
  const company = input.company?.trim() ?? ""
  const summary = input.summary?.trim() ?? ""

  if (!name || !email) {
    return { success: false, message: "이름과 이메일을 입력해 주세요." }
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { success: false, message: "이메일 주소를 다시 확인해 주세요." }
  }

  const message = [company ? `회사: ${company}` : null, "[TCO 계산 결과]", summary]
    .filter(Boolean)
    .join("\n")

  const result = await saveInquiry({ name, email, message, source: "tco-calculator" })

  if (!result.ok) {
    return {
      success: false,
      message: "접수 중 문제가 발생했습니다. 070-4448-6960 또는 contact@nomu.com 으로 연락 주세요.",
    }
  }
  return { success: true }
}
