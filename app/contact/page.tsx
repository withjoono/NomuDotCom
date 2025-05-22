"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowRight, Mail, Phone, MessageSquare, Building } from "lucide-react"
import Navigation from "@/components/navigation"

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

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      // 여기서는 실제 제출 대신 성공 시뮬레이션
      await new Promise((resolve) => setTimeout(resolve, 1500))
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
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <div className="min-h-screen flex flex-col justify-center pt-24 pb-16 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
              문의하기
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              프로젝트에 대해 이야기하고 싶으신가요? 아래 양식을 작성하시거나 직접 연락해 주세요.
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
                      <p className="text-gray-300">010-2518-7139</p>
                      <p className="text-gray-300">042-484-3356</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">이메일</h3>
                      <p className="text-gray-300">withjuno@naver.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center flex-shrink-0">
                      <Building className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">주소</h3>
                      <p className="text-gray-300">대전광역시 서구 한밭대로 707번길 15, 6층</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">카카오톡</h3>
                      <p className="text-gray-300">withjuno</p>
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
                        placeholder="문의 내용을 입력해 주세요."
                      />
                    </div>

                    {error && <p className="text-red-500 mb-4">{error}</p>}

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
                  <p className="text-gray-300 mb-8 text-lg max-w-md">빠른 시일 내에 연락드리겠습니다. 감사합니다.</p>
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
    </div>
  )
}

