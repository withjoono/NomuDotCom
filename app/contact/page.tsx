"use client"

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowRight, Mail, Phone, MessageSquare, Building } from "lucide-react"
import { submitContactForm } from "@/app/actions/contact-actions"
import { COMPANY } from "@/lib/site"
import { SERVICES } from "@/lib/services"
import { MarketingShell } from "@/components/marketing"

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState("")
  const [service, setService] = useState("")

  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get("service")
    if (selected && SERVICES.some(item => item.id === selected)) setService(selected)
  }, [])

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      const selectedService = SERVICES.find(item => item.id === service)
      const result = await submitContactForm({ ...formState, message: selectedService ? `[상담 분야: ${selectedService.title}]\n${formState.message}` : formState.message })

      if (!result.success) {
        setError(result.message ?? "문의 제출 중 오류가 발생했습니다. 다시 시도해 주세요.")
        return
      }

      setIsSubmitted(true)
      setFormState({
        name: "",
        email: "",
        phone: "",
        message: "",
      })
    } catch (err) {
      setError("문의 제출 중 오류가 발생했습니다. 다시 시도해 주세요.")
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <MarketingShell>
      <div className="min-h-screen flex flex-col justify-center pt-24 pb-16 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
              프로젝트 상담
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              현재 사용하는 도구와 바꾸고 싶은 업무를 알려주세요. 접수 내용을 확인한 뒤 필요한 자료와 상담 일정을 회신합니다.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="bg-white/5 rounded-xl p-8 border border-white/10 mb-8">
                <h2 className="text-2xl font-semibold mb-6 text-blue-400">연락처 정보</h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">전화</h3>
                      <a href={`tel:${COMPANY.phone}`} className="text-gray-300">{COMPANY.phone}</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">이메일</h3>
                      <a href={`mailto:${COMPANY.email}`} className="text-gray-300">{COMPANY.email}</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center flex-shrink-0">
                      <Building className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">주소</h3>
                      <p className="text-gray-300">{COMPANY.address.locality} {COMPANY.address.street}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">카카오톡</h3>
                      <p className="text-gray-300">nomuai</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-8 border border-white/10">
              {!isSubmitted ? (
                <>
                  <h2 className="text-2xl font-semibold mb-6 text-blue-400">문의하기</h2>
                  <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                      <label htmlFor="service" className="mb-2 block text-sm text-gray-300">상담 분야 (선택)</label>
                      <select id="service" name="service" value={service} onChange={event => setService(event.target.value)} className="w-full rounded-md border border-white/20 bg-slate-900 p-3 text-white">
                        <option value="">함께 정리하고 싶어요</option>
                        {SERVICES.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
                      </select>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                          이름
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          required
                          className="bg-white/5 border-white/10 text-white"
                          placeholder="홍길동"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                          이메일
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formState.email}
                          onChange={handleChange}
                          required
                          className="bg-white/5 border-white/10 text-white"
                          placeholder="example@example.com"
                        />
                      </div>
                    </div>

                    <div className="mb-6">
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                        전화번호
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        className="bg-white/5 border-white/10 text-white"
                        placeholder="010-1234-5678"
                      />
                    </div>

                    <div className="mb-6">
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                        메시지
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        required
                        className="bg-white/5 border-white/10 text-white min-h-[200px]"
                        maxLength={4500}
                        placeholder={"예: 50명 규모의 회사에서 엑셀로 근태를 관리하고 있습니다. 휴가 승인과 급여 자료 연결이 필요합니다.\n희망 시기와 예산 범위가 있으면 함께 알려주세요."}
                      />
                    </div>

                    <p className="mb-5 text-xs leading-6 text-slate-400">문의 검토와 회신을 위해 이름·이메일·문의 내용 및 선택 입력한 전화번호를 접수합니다. 직원 개인 정보나 실제 급여 자료는 입력하지 마세요. 제출만으로 계약이나 비용이 발생하지 않습니다.</p>
                    {error && <p role="alert" className="text-red-400 mb-4">{error}</p>}

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-3 w-full"
                    >
                      {isSubmitting ? (
                        "제출 중..."
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          문의하기
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      )}
                    </Button>
                  </form>
                </>
              ) : (
                <div className="text-center py-12 h-full flex flex-col items-center justify-center">
                  <h3 className="text-3xl font-bold mb-4">문의가 성공적으로 제출되었습니다!</h3>
                  <p className="text-gray-300 mb-8 text-lg max-w-md">접수 내용을 확인한 뒤 입력하신 연락처로 필요한 자료와 상담 일정을 안내하겠습니다.</p>
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-3"
                  >
                    <span className="flex items-center gap-2">
                      새 문의하기
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MarketingShell>
  )
}
