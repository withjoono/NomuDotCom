"use server"

type ContactFormData = {
  name: string
  email: string
  phone: string
  message: string
}

export async function submitContactForm(formData: ContactFormData) {
  try {
    // 이메일 전송 로직 (실제 구현은 나중에)
    console.log("Form submitted:", formData)

    // 성공 시뮬레이션
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return { success: true }
  } catch (error) {
    console.error("Contact form submission error:", error)
    return {
      success: false,
      message: "문의 제출 중 오류가 발생했습니다. 다시 시도해 주세요.",
    }
  }
}

