"use server"

import { saveInquiry } from "@/lib/leads"

export type ContactFormData = {
  name: string
  email: string
  phone: string
  message: string
}

export type ContactFormResult = {
  success: boolean
  message?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function submitContactForm(formData: ContactFormData): Promise<ContactFormResult> {
  const name = formData.name?.trim() ?? ""
  const email = formData.email?.trim() ?? ""
  const phone = formData.phone?.trim() ?? ""
  const message = formData.message?.trim() ?? ""

  if (!name || !email || !message) {
    return { success: false, message: "이름, 이메일, 문의 내용은 필수입니다." }
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { success: false, message: "이메일 주소를 다시 확인해 주세요." }
  }
  if (message.length > 5000) {
    return { success: false, message: "문의 내용이 너무 깁니다. 5,000자 이내로 작성해 주세요." }
  }

  const result = await saveInquiry({ name, email, phone, message, source: "contact-form" })

  if (!result.ok) {
    // 저장에 실패하면 성공했다고 말하지 않습니다 — 방문자가 연락이 갔다고 오해하면 안 됩니다.
    return {
      success: false,
      message: "문의 접수 중 문제가 발생했습니다. 070-4448-6960 또는 contact@nomu.com 으로 연락 주세요.",
    }
  }

  return { success: true }
}
